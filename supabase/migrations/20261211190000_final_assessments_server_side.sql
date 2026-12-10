-- Évaluations finales : corrigés et explications gardés côté serveur.
--
-- Depuis 20261124134222, le serveur corrige chaque quiz, mais les corrigés
-- restaient lisibles dans le code des leçons (bundle et lesson_content). Pour
-- les évaluations finales, qui débloquent le certificat :
--   * leurs corrigés et explications ne sont plus livrés au navigateur
--     (supabase/final-assessments.json côté dépôt ; retirés de lesson_content
--     à chaque enregistrement depuis le CMS) ;
--   * karatou_submit_final_assessment corrige le quiz entier en une fois ; il
--     ne renvoie le détail par question et les explications qu'en cas de
--     réussite (un échec ne donne que le score) ;
--   * 10 tentatives par 24 h pour une évaluation finale (30 par heure ailleurs) ;
--   * karatou_admin_final_quiz rend les corrigés à l'éditeur /admin/lecons.
--
-- Une évaluation finale ajoutée plus tard : l'ajouter à
-- supabase/final-assessments.json, régénérer avec scripts/quiz-keys-sql.mjs, puis
-- « update public.karatou_courses set lesson_content = lesson_content where id = … ».

create table if not exists app_private.karatou_final_assessments (
  module_slug text not null,
  course_id text not null,
  primary key (module_slug, course_id)
);
revoke all on app_private.karatou_final_assessments from public, anon, authenticated;

create table if not exists app_private.karatou_quiz_explanations (
  module_slug text not null,
  course_id text not null,
  source text not null check (source in ('bundle', 'cms')),
  lang text not null check (lang in ('fr', 'en', 'ha')),
  explanations text[] not null check (cardinality(explanations) <= 50),
  updated_at timestamptz not null default now(),
  primary key (module_slug, course_id, source, lang)
);
revoke all on app_private.karatou_quiz_explanations from public, anon, authenticated;

create or replace function app_private.karatou_is_final_assessment(input_module_slug text, input_course_id text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from app_private.karatou_final_assessments f
    where f.module_slug = input_module_slug and f.course_id = input_course_id
  );
$$;
revoke all on function app_private.karatou_is_final_assessment(text, text) from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- CMS : une évaluation finale est enregistrée sans ses corrigés.
-- Les réponses et explications envoyées par l'éditeur partent dans app_private ;
-- une question envoyée sans réponse garde l'ancienne (même nombre de questions).
-- ---------------------------------------------------------------------------
create or replace function app_private.karatou_hide_final_quiz_answers()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_slug text;
  v_lang text;
  v_quiz jsonb;
  v_count integer;
  v_old_answers text[];
  v_old_explanations text[];
  v_answers text[];
  v_explanations text[];
  v_clean jsonb;
  v_content jsonb;
begin
  select m.slug into v_slug from public.karatou_modules m where m.id = new.module_id;
  if v_slug is null or not app_private.karatou_is_final_assessment(v_slug, new.id) then
    return new;
  end if;

  v_content := new.lesson_content;
  foreach v_lang in array array['fr', 'en', 'ha'] loop
    if v_content is null or jsonb_typeof(v_content -> v_lang) is distinct from 'object' then
      delete from app_private.karatou_quiz_keys k
      where k.module_slug = v_slug and k.course_id = new.id and k.source = 'cms' and k.lang = v_lang;
      delete from app_private.karatou_quiz_explanations e
      where e.module_slug = v_slug and e.course_id = new.id and e.source = 'cms' and e.lang = v_lang;
      continue;
    end if;

    v_quiz := v_content -> v_lang -> 'quiz';
    if jsonb_typeof(v_quiz) is distinct from 'array' then
      v_quiz := '[]'::jsonb;
    end if;
    v_count := jsonb_array_length(v_quiz);

    select k.answers into v_old_answers from app_private.karatou_quiz_keys k
    where k.module_slug = v_slug and k.course_id = new.id and k.source = 'cms' and k.lang = v_lang;
    select e.explanations into v_old_explanations from app_private.karatou_quiz_explanations e
    where e.module_slug = v_slug and e.course_id = new.id and e.source = 'cms' and e.lang = v_lang;
    if coalesce(cardinality(v_old_answers), -1) <> v_count then v_old_answers := null; end if;
    if coalesce(cardinality(v_old_explanations), -1) <> v_count then v_old_explanations := null; end if;
    -- First CMS save of a language (the editor started from the bundled lesson,
    -- which has no key): the bundled key and explanations fill the gaps.
    if v_old_answers is null then
      select k.answers into v_old_answers from app_private.karatou_quiz_keys k
      where k.module_slug = v_slug and k.course_id = new.id and k.source = 'bundle'
        and cardinality(k.answers) = v_count;
    end if;
    if v_old_explanations is null then
      select e.explanations into v_old_explanations from app_private.karatou_quiz_explanations e
      where e.module_slug = v_slug and e.course_id = new.id and e.source = 'bundle' and e.lang = v_lang
        and cardinality(e.explanations) = v_count;
    end if;

    select
      coalesce(array_agg(upper(coalesce(nullif(trim(q.value ->> 'answer'), ''), v_old_answers[q.i], '')) order by q.i), '{}'),
      coalesce(array_agg(coalesce(nullif(q.value ->> 'explanation', ''), v_old_explanations[q.i], '') order by q.i), '{}'),
      coalesce(jsonb_agg(q.value - 'answer' - 'explanation' order by q.i), '[]'::jsonb)
    into v_answers, v_explanations, v_clean
    from jsonb_array_elements(v_quiz) with ordinality as q(value, i);

    insert into app_private.karatou_quiz_keys (module_slug, course_id, source, lang, answers, updated_at)
    values (v_slug, new.id, 'cms', v_lang, v_answers, now())
    on conflict (module_slug, course_id, source, lang)
      do update set answers = excluded.answers, updated_at = excluded.updated_at;
    insert into app_private.karatou_quiz_explanations (module_slug, course_id, source, lang, explanations, updated_at)
    values (v_slug, new.id, 'cms', v_lang, v_explanations, now())
    on conflict (module_slug, course_id, source, lang)
      do update set explanations = excluded.explanations, updated_at = excluded.updated_at;

    if jsonb_typeof(v_content -> v_lang -> 'quiz') = 'array' then
      v_content := jsonb_set(v_content, array[v_lang, 'quiz'], v_clean);
    end if;
  end loop;

  new.lesson_content := v_content;
  return new;
end;
$$;
revoke all on function app_private.karatou_hide_final_quiz_answers() from public, anon, authenticated;

drop trigger if exists karatou_courses_hide_final_quiz_answers on public.karatou_courses;
create trigger karatou_courses_hide_final_quiz_answers
  before insert or update of lesson_content, module_id on public.karatou_courses
  for each row execute function app_private.karatou_hide_final_quiz_answers();

-- Le déclencheur de 20261124134222 reconstruit les corrigés CMS depuis
-- lesson_content : il laisse désormais les évaluations finales au précédent.
create or replace function app_private.karatou_sync_cms_quiz_keys()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_slug text;
  v_lang text;
  v_quiz jsonb;
begin
  select m.slug into v_slug from public.karatou_modules m where m.id = new.module_id;
  if v_slug is not null and app_private.karatou_is_final_assessment(v_slug, new.id) then
    return new;
  end if;

  delete from app_private.karatou_quiz_keys k
  where k.course_id = new.id and k.source = 'cms';

  if v_slug is null or new.lesson_content is null then
    return new;
  end if;

  foreach v_lang in array array['fr', 'en', 'ha'] loop
    if jsonb_typeof(new.lesson_content -> v_lang) = 'object' then
      v_quiz := new.lesson_content -> v_lang -> 'quiz';
      if jsonb_typeof(v_quiz) is distinct from 'array' then
        v_quiz := '[]'::jsonb;
      end if;
      insert into app_private.karatou_quiz_keys (module_slug, course_id, source, lang, answers)
      values (
        v_slug, new.id, 'cms', v_lang,
        coalesce(
          (select array_agg(upper(coalesce(q.value ->> 'answer', '')) order by q.ordinality)
           from jsonb_array_elements(v_quiz) with ordinality as q(value, ordinality)),
          '{}'::text[]
        )
      );
    end if;
  end loop;
  return new;
end;
$$;
revoke all on function app_private.karatou_sync_cms_quiz_keys() from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- Corrigé de la version vue par l'apprenant (même règle que karatou_submit_quiz).
-- ---------------------------------------------------------------------------
create or replace function app_private.karatou_quiz_key_for(
  input_module_slug text, input_course_id text, input_lang text, input_count integer
)
returns text[]
language sql
stable
security definer
set search_path = ''
as $$
  select k.answers
  from app_private.karatou_quiz_keys k
  where k.module_slug = input_module_slug
    and k.course_id = input_course_id
    and ((k.source = 'cms' and k.lang = input_lang) or k.source = 'bundle')
    and cardinality(k.answers) = input_count
  order by case k.source when 'cms' then 0 else 1 end
  limit 1;
$$;
revoke all on function app_private.karatou_quiz_key_for(text, text, text, integer) from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- karatou_submit_quiz : inchangé, sauf la limite des évaluations finales
-- (10 tentatives par 24 h : le score seul ne doit pas suffire à deviner le corrigé).
-- ---------------------------------------------------------------------------
create or replace function public.karatou_submit_quiz(
  input_module_slug text,
  input_course_id text,
  input_lang text,
  input_answers text[],
  input_completed_at timestamptz default null
)
returns table (status text, correct integer, total integer)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := (select auth.uid());
  v_answers text[] := coalesce(input_answers, '{}'::text[]);
  v_key text[];
  v_found boolean := false;
  v_candidate record;
  v_correct integer := 0;
  v_total integer;
  v_passed boolean;
  v_recent integer;
  v_completed_at timestamptz;
  v_final boolean;
begin
  if v_user is null then
    raise exception 'auth required' using errcode = '28000';
  end if;

  -- The lesson must be one the learner can see: published, in a published
  -- module (platform admins may also complete drafts while reviewing them).
  if not exists (
    select 1
    from public.karatou_courses c
    join public.karatou_modules m on m.id = c.module_id
    where c.id = input_course_id
      and m.slug = input_module_slug
      and ((c.status = 'published' and m.status = 'published')
           or (select app_private.karatou_is_platform_admin()))
  ) then
    raise exception 'lesson not found' using errcode = 'P0002';
  end if;

  if cardinality(v_answers) > 50 then
    raise exception 'too many answers' using errcode = '22023';
  end if;

  -- 30 attempts per lesson per hour: retrying is part of learning, brute force
  -- is not. A final assessment allows 10 attempts per 24 hours.
  v_final := app_private.karatou_is_final_assessment(input_module_slug, input_course_id);
  select count(*) into v_recent
  from app_private.karatou_quiz_attempts a
  where a.user_id = v_user
    and a.module_slug = input_module_slug
    and a.course_id = input_course_id
    and a.attempted_at > now() - case when v_final then interval '24 hours' else interval '1 hour' end;
  if v_recent >= (case when v_final then 10 else 30 end) then
    return query select 'rate_limited'::text, 0, 0;
    return;
  end if;

  -- The key of the version the learner saw: the CMS lesson in their language,
  -- else the bundled lesson. A course with neither runs the app's generated
  -- two-question template (LessonPlayer buildLesson: B, A).
  for v_candidate in
    select k.answers
    from app_private.karatou_quiz_keys k
    where k.module_slug = input_module_slug
      and k.course_id = input_course_id
      and ((k.source = 'cms' and k.lang = input_lang) or k.source = 'bundle')
    order by case k.source when 'cms' then 0 else 1 end
  loop
    v_found := true;
    if cardinality(v_candidate.answers) = cardinality(v_answers)
       or (cardinality(v_candidate.answers) = 0 and cardinality(v_answers) = 0) then
      v_key := v_candidate.answers;
      exit;
    end if;
  end loop;
  if not v_found then
    v_key := array['B', 'A'];
  end if;

  if v_key is null or coalesce(cardinality(v_key), 0) <> coalesce(cardinality(v_answers), 0) then
    -- The app shows another version of the quiz than the server knows
    -- (outdated app, or lesson edited meanwhile): ask for a reload.
    return query select 'mismatch'::text, 0, coalesce(cardinality(v_key), 0);
    return;
  end if;

  v_total := coalesce(cardinality(v_key), 0);
  if v_total > 0 then
    select count(*) into v_correct
    from generate_subscripts(v_key, 1) as i
    where upper(trim(coalesce(v_answers[i], ''))) = v_key[i];
  end if;
  v_passed := v_total = 0 or v_correct * 10 >= v_total * 7;

  insert into app_private.karatou_quiz_attempts (user_id, module_slug, course_id, correct, total, passed)
  values (v_user, input_module_slug, input_course_id, v_correct, v_total, v_passed);

  if v_passed then
    -- An offline completion keeps the date it happened, within the last 30 days.
    v_completed_at := greatest(now() - interval '30 days', least(now(), coalesce(input_completed_at, now())));
    insert into public.karatou_learner_progress (user_id, module_slug, course_id, completed_at)
    values (v_user, input_module_slug, input_course_id, v_completed_at)
    on conflict (user_id, module_slug, course_id) do nothing;
  end if;

  return query select case when v_passed then 'passed' else 'failed' end, v_correct, v_total;
end;
$$;
revoke all on function public.karatou_submit_quiz(text, text, text, text[], timestamptz) from public, anon;
grant execute on function public.karatou_submit_quiz(text, text, text, text[], timestamptz) to authenticated;

-- ---------------------------------------------------------------------------
-- Évaluation finale : correction en une fois. Détail et explications
-- seulement en cas de réussite.
-- ---------------------------------------------------------------------------
create or replace function public.karatou_submit_final_assessment(
  input_module_slug text,
  input_course_id text,
  input_lang text,
  input_answers text[]
)
returns table (status text, correct integer, total integer, results boolean[], explanations text[])
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_answers text[] := coalesce(input_answers, '{}'::text[]);
  v_grade record;
  v_key text[];
  v_results boolean[];
  v_explanations text[];
begin
  if not app_private.karatou_is_final_assessment(input_module_slug, input_course_id) then
    raise exception 'not a final assessment' using errcode = '22023';
  end if;

  select g.status, g.correct, g.total into v_grade
  from public.karatou_submit_quiz(input_module_slug, input_course_id, input_lang, v_answers) as g;

  if v_grade.status = 'passed' then
    v_key := app_private.karatou_quiz_key_for(input_module_slug, input_course_id, input_lang, cardinality(v_answers));
    select array_agg(upper(trim(coalesce(v_answers[i], ''))) = v_key[i] order by i)
    into v_results
    from generate_subscripts(v_key, 1) as i;

    select e.explanations into v_explanations
    from app_private.karatou_quiz_explanations e
    where e.module_slug = input_module_slug
      and e.course_id = input_course_id
      and e.lang = input_lang
      and cardinality(e.explanations) = cardinality(v_answers)
    order by case e.source when 'cms' then 0 else 1 end
    limit 1;
  end if;

  return query select v_grade.status, v_grade.correct, v_grade.total, v_results, v_explanations;
end;
$$;
revoke all on function public.karatou_submit_final_assessment(text, text, text, text[]) from public, anon;
grant execute on function public.karatou_submit_final_assessment(text, text, text, text[]) to authenticated;

-- ---------------------------------------------------------------------------
-- Éditeur /admin/lecons : corrigés et explications d'une évaluation finale.
-- { "fr": { "answers": [...], "explanations": [...] }, "en": …, "ha": … }
-- ---------------------------------------------------------------------------
create or replace function public.karatou_admin_final_quiz(input_course_id text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_slug text;
  v_lang text;
  v_answers text[];
  v_explanations text[];
  v_result jsonb := '{}'::jsonb;
begin
  if not (select app_private.karatou_is_platform_admin()) then
    raise exception 'forbidden' using errcode = '42501';
  end if;

  select m.slug into v_slug
  from public.karatou_courses c join public.karatou_modules m on m.id = c.module_id
  where c.id = input_course_id;
  if v_slug is null or not app_private.karatou_is_final_assessment(v_slug, input_course_id) then
    return v_result;
  end if;

  foreach v_lang in array array['fr', 'en', 'ha'] loop
    v_answers := null;
    v_explanations := null;
    select k.answers into v_answers from app_private.karatou_quiz_keys k
    where k.module_slug = v_slug and k.course_id = input_course_id
      and ((k.source = 'cms' and k.lang = v_lang) or k.source = 'bundle')
    order by case k.source when 'cms' then 0 else 1 end
    limit 1;
    select e.explanations into v_explanations from app_private.karatou_quiz_explanations e
    where e.module_slug = v_slug and e.course_id = input_course_id and e.lang = v_lang
    order by case e.source when 'cms' then 0 else 1 end
    limit 1;
    if v_answers is not null then
      v_result := v_result || jsonb_build_object(
        v_lang, jsonb_build_object('answers', to_jsonb(v_answers), 'explanations', to_jsonb(coalesce(v_explanations, '{}'::text[])))
      );
    end if;
  end loop;
  return v_result;
end;
$$;
revoke all on function public.karatou_admin_final_quiz(text) from public, anon;
grant execute on function public.karatou_admin_final_quiz(text) to authenticated;

-- Generated by scripts/quiz-keys-sql.mjs from supabase/quiz-keys.json — do not edit by hand.
-- Answer keys of the lessons bundled with the app (52 lessons).
delete from app_private.karatou_quiz_keys where source = 'bundle';
insert into app_private.karatou_quiz_keys (module_slug, course_id, source, lang, answers) values
  ('creer-agents-ia', 'ag1', 'bundle', '*', '{B,A,C,B,D}'),
  ('creer-agents-ia', 'ag2', 'bundle', '*', '{B,C,A,D,C}'),
  ('creer-agents-ia', 'ag3', 'bundle', '*', '{B,A,D,C,B}'),
  ('creer-agents-ia', 'ag4', 'bundle', '*', '{C,A,B,D,B}'),
  ('creer-agents-ia', 'ag5', 'bundle', '*', '{B,C,A,D,A}'),
  ('creer-agents-ia', 'ag6', 'bundle', '*', '{B,D,A,C,D}'),
  ('creer-agents-ia', 'ag7', 'bundle', '*', '{B,C,D,A,B}'),
  ('creer-agents-ia', 'ag8', 'bundle', '*', '{C,A,B,C,B,A,D,B,A,D}'),
  ('data-analysis', 'd1', 'bundle', '*', '{A,C,B,D,A}'),
  ('data-analysis', 'd2', 'bundle', '*', '{B,C,B,B,A}'),
  ('data-analysis', 'd3', 'bundle', '*', '{B,C,B,A,D}'),
  ('data-analysis', 'd4', 'bundle', '*', '{A,B,C,B,C}'),
  ('data-analysis', 'd5', 'bundle', '*', '{B,C,D,B,B}'),
  ('data-analysis', 'd6', 'bundle', '*', '{B,C,B,A,D}'),
  ('gestion-projet', 'p1', 'bundle', '*', '{B,C,A,D,C}'),
  ('gestion-projet', 'p2', 'bundle', '*', '{B,C,A,C,A}'),
  ('gestion-projet', 'p3', 'bundle', '*', '{B,A,C,B,A}'),
  ('gestion-projet', 'p4', 'bundle', '*', '{B,A,C,B,A}'),
  ('gestion-projet', 'p5', 'bundle', '*', '{B,C,A,D,A}'),
  ('ia-administration', 'ad1', 'bundle', '*', '{C,A,B,D,B}'),
  ('ia-administration', 'ad2', 'bundle', '*', '{B,C,A,D,B}'),
  ('ia-administration', 'ad3', 'bundle', '*', '{A,B,C,D,B}'),
  ('ia-administration', 'ad4', 'bundle', '*', '{B,C,D,A,B}'),
  ('ia-administration', 'ad5', 'bundle', '*', '{C,B,C,A,D}'),
  ('ia-expliquee-simplement', 'is1', 'bundle', '*', '{B,C,A,D,C}'),
  ('ia-expliquee-simplement', 'is2', 'bundle', '*', '{C,A,D,A,B}'),
  ('ia-expliquee-simplement', 'is3', 'bundle', '*', '{C,A,D,B,A}'),
  ('ia-expliquee-simplement', 'is4', 'bundle', '*', '{B,D,A,C,B}'),
  ('ia-expliquee-simplement', 'is5', 'bundle', '*', '{B,A,C,D,B}'),
  ('ia-expliquee-simplement', 'is6', 'bundle', '*', '{C,B,A,D,C}'),
  ('ia-expliquee-simplement', 'is7', 'bundle', '*', '{C,A,D,B,B,A,D,C}'),
  ('intelligence-artificielle', 'c1', 'bundle', '*', '{B,D,C,A,C}'),
  ('intelligence-artificielle', 'c2', 'bundle', '*', '{B,C,C,D,B}'),
  ('intelligence-artificielle', 'c3', 'bundle', '*', '{B,C,D,A,C}'),
  ('intelligence-artificielle', 'c4', 'bundle', '*', '{C,D,B,A,C}'),
  ('intelligence-artificielle', 'c5', 'bundle', '*', '{C,D,B,C,C}'),
  ('intelligence-artificielle', 'c6', 'bundle', '*', '{B,C,C,C,B}'),
  ('intelligence-artificielle', 'c7', 'bundle', '*', '{C,D,B,C,B}'),
  ('intelligence-artificielle', 'c8', 'bundle', '*', '{B,B,C,D,B,B,C,B,C}'),
  ('introduction-claude-ai', 'cl1', 'bundle', '*', '{B,B,C}'),
  ('introduction-claude-ai', 'cl2', 'bundle', '*', '{B,B,C}'),
  ('introduction-claude-ai', 'cl3', 'bundle', '*', '{B,B,B}'),
  ('introduction-claude-ai', 'cl4', 'bundle', '*', '{B,B,B}'),
  ('introduction-claude-ai', 'cl5', 'bundle', '*', '{B,C,B}'),
  ('introduction-claude-ai', 'cl6', 'bundle', '*', '{B,B,A,B,B,B,B,B,C,B}'),
  ('outils-ia-gratuits', 'og1', 'bundle', '*', '{B,C,A,D,B}'),
  ('outils-ia-gratuits', 'og2', 'bundle', '*', '{B,C,A,C,A}'),
  ('outils-ia-gratuits', 'og3', 'bundle', '*', '{B,A,C,D,A}'),
  ('outils-ia-gratuits', 'og4', 'bundle', '*', '{B,C,D,A,C}'),
  ('outils-ia-gratuits', 'og5', 'bundle', '*', '{B,C,A,D,C}'),
  ('outils-ia-gratuits', 'og6', 'bundle', '*', '{B,D,A,C,B}'),
  ('outils-ia-gratuits', 'og7', 'bundle', '*', '{B,C,A,D,B,D,A,C}');

-- Final assessments: graded on the server only; their answers and explanations
-- never reach the browser (7 lessons).
delete from app_private.karatou_final_assessments;
insert into app_private.karatou_final_assessments (module_slug, course_id) values
  ('intelligence-artificielle', 'c8'),
  ('introduction-claude-ai', 'cl6'),
  ('data-analysis', 'd6'),
  ('creer-agents-ia', 'ag8'),
  ('ia-administration', 'ad5'),
  ('ia-expliquee-simplement', 'is7'),
  ('outils-ia-gratuits', 'og7');
delete from app_private.karatou_quiz_explanations where source = 'bundle';
insert into app_private.karatou_quiz_explanations (module_slug, course_id, source, lang, explanations) values
  ('intelligence-artificielle', 'c8', 'bundle', 'fr', array[
    'L''IA désigne des techniques — notamment le machine learning — qui permettent aux machines d''accomplir des tâches cognitives à partir de données. Ce n''est pas un robot humanoïde universel ni un remplacement total de l''humain. C''est un ensemble d''outils puissants mais limités et contextuels.',
    'La qualité d''un modèle de machine learning dépend directement de la représentativité de ses données d''entraînement. Des données européennes ne capturent pas les variétés locales, les cycles saisonniers sahéliens ni les pratiques agronomiques africaines. Le résultat sera biaisé et peu fiable pour ce contexte.',
    'Les LLM génèrent du texte par prédiction statistique, pas par raisonnement logique vérifié. Ils peuvent produire des affirmations fausses — appelées hallucinations — avec un ton assuré. Il est donc indispensable de vérifier les informations critiques auprès de sources fiables avant de les utiliser.',
    'Un prompt efficace précise le rôle attribué à l''IA, le contexte spécifique, le format attendu, le destinataire et les informations à mettre en avant. Le prompt D contient tous ces éléments. Les options A, B et C sont trop vagues pour produire un résultat exploitable, quel que soit le métier.',
    'La bonne pratique consiste à débuter par un cas d''usage simple, mesurable et peu risqué — la traduction d''un formulaire, la mise au propre de notes de réunion ou la génération d''un modèle de rapport. Cela permet d''apprendre, de construire la confiance de l''équipe et de démontrer la valeur avant de passer à des usages plus complexes. Cela vaut pour une entreprise, une administration ou une école autant que pour une ONG.',
    'Le human-in-the-loop signifie que l''IA assiste mais ne décide pas seule sur les questions importantes. Une personne qualifiée valide les sorties de l''IA avant action. C''est essentiel partout où une erreur touche directement quelqu''un : un client, un patient, un élève, un candidat ou un bénéficiaire.',
    'Les biais dans l''IA proviennent le plus souvent des données d''entraînement. Si ces données surreprésentent un type de profil ou de contexte, le modèle sera moins juste pour les autres. Identifier et corriger ces biais est une responsabilité éthique et professionnelle dans tout déploiement d''IA, en entreprise comme sur le terrain.',
    'Les données des bénéficiaires sont sensibles et protégées par les principes humanitaires et les réglementations applicables. Il faut anonymiser ou pseudonymiser avant traitement, et n''utiliser que des outils dont la politique de confidentialité et le stockage des données sont conformes à vos obligations. Le HTTPS seul ne suffit pas.',
    'Dans les contextes de faible connectivité, le premier critère de sélection d''un outil est son fonctionnement hors ligne ou en mode faible bande passante, et sa compatibilité avec les appareils réellement disponibles. Un outil inutilisable sur le terrain n''a aucune valeur, quelle que soit sa sophistication technique.'
  ]::text[]),
  ('intelligence-artificielle', 'c8', 'bundle', 'en', array[
    'AI refers to techniques — particularly machine learning — that enable machines to accomplish cognitive tasks using data. It is not a universal humanoid robot or a total replacement for humans. It is a set of powerful but limited and context-dependent tools.',
    'The quality of a machine learning model depends directly on how representative its training data is. European data does not capture local varieties, Sahelian seasonal cycles, or African agronomic practices. The result will be biased and unreliable for this context.',
    'LLMs generate text through statistical prediction, not verified logical reasoning. They can produce false statements — called hallucinations — in a confident tone. It is therefore essential to verify critical information against reliable sources before using it.',
    'An effective prompt specifies the role assigned to the AI, the specific context, the expected format, the audience, and the key information to highlight. Option D contains all these elements. Options A, B, and C are too vague to produce a usable result, whatever the field.',
    'Best practice is to start with a simple, measurable, and low-risk use case — translating a form, cleaning up meeting notes, or generating a report template. This allows learning, building team confidence, and demonstrating value before moving to more complex uses. It holds for a company, a public administration, or a school as much as for an NGO.',
    'Human-in-the-loop means AI assists but does not decide alone on important matters. A qualified person validates AI outputs before action. This is essential wherever an error directly affects someone: a customer, a patient, a student, an applicant, or a beneficiary.',
    'Biases in AI most often come from training data. If that data over-represents one type of profile or context, the model will be less fair to the others. Identifying and correcting these biases is an ethical and professional responsibility in any AI deployment, in a company as much as in the field.',
    'Beneficiary data is sensitive and protected by humanitarian principles and applicable regulations. You must anonymize or pseudonymize before processing, and only use tools whose privacy policy and data storage meet your obligations. HTTPS alone is not sufficient.',
    'In low-connectivity contexts, the primary selection criterion for a tool is its ability to work offline or in low-bandwidth mode, and its compatibility with devices actually available in the field. A tool that cannot be used in the field has no value, regardless of its technical sophistication.'
  ]::text[]),
  ('intelligence-artificielle', 'c8', 'bundle', 'ha', array[
    'AI tana nufin hanyoyi — musamman machine learning — da ke ba na''urori damar aikata ayyuka na fahimta ta amfani da bayanai. Ba ta''aziya ta duniya ba ce kuma ba cikakkiyar maye gurbin dan adam ba ce. Jerin kayan aiki ne masu karfi amma masu iyakoki kuma suna dogaro da yanayin da ake amfani da su.',
    'Ingancin samfurin machine learning ya dogara kai tsaye akan yadda bayanai na horarwa suka wakilci gaskiya. Bayanai na Turai ba sa kama nau''ukan gida, lokutan damina na Sahel, ko ayyukan noma na Afirka. Sakamakon zai kasance mai son zuciya kuma mara aminci ga wannan yanayi.',
    'LLM suna kirkirar rubutu ta hanyar hasashen lissafi, ba hujja ta dabaru mai tabbaci ba. Suna iya samar da fada karya — wanda ake kira hallucinations — da sautin da yake da yakini. Don haka yana da muhimmanci a tabbatar da bayanan da suka fi muhimmanci daga hukumomi kafin amfani da su.',
    'Prompt mai inganci yana fayyace rawa da aka ba AI, takamaiman mahallin, tsarin da ake tsammani, mai sauraro, da bayanan da ya fi muhimmanci don nuni. Zabi D yana dauke da dukkan wadannan abubuwa. Zabubbukan A, B, da C sun yi kasa da kyau don samar da sakamako mai amfani, a kowace sana''a.',
    'Ka''idar da ta fi kyau ita ce fara da amfani mai sauki, za a iya aunawa, kuma mara hadari — fassara fom, tsaftace bayanan taro, ko kirkirar samfurin rahoto. Wannan yana ba damar koyo, gina amincin kungiya, da nuna daraja kafin tafiya zuwa amfani mai hadaddun yanayi. Wannan yana aiki ga kamfani, ma''aikatar gwamnati, ko makaranta kamar yadda yake ga NGO.',
    'Human-in-the-loop yana nufin AI tana taimakawa amma ba ta yanke shawara kadai a kan muhimman al''amura ba. Mutum mai cancanta yana tabbatar da abubuwan da AI ta samar kafin aiki. Wannan yana da muhimmanci duk inda kuskure zai iya shafar wani kai tsaye: abokin ciniki, mara lafiya, dalibi, mai neman aiki, ko mai amfana.',
    'Son zuciya a cikin AI yawanci yana fitowa daga bayanai na horarwa. Idan wadancan bayanai sun wakilci wani nau''in mutane ko yanayi fiye da kima, samfurin ba zai yi adalci ba ga sauran. Gano da gyara wadannan son zuciya alhakin da''a ne na kwararru a kowace tura AI, a kamfani kamar yadda yake a filin aiki.',
    'Bayanai na masu amfana suna da matukar mahimmanci kuma ka''idodin agaji da dokokin da ake amfani da su suna kare su. Dole ne a cire sunayen ko sauya su kafin sarrafa, kuma a yi amfani kawai da kayan aikin da manufar sirri da adana bayanansu suka dace da alhakinku. HTTPS kadai bai isa ba.',
    'A yanayin hadin intanet kasa, ma''aunin zabe na farko na kayan aiki shi ne ikon aiki ba tare da intanet ba ko a cikin karancin bandwidth, da kuma dacewarsa da na''urori da suke samuwa a filin aiki. Kayan aiki da ba za a iya amfani da shi a filin aiki ba yana da daraja sifili, ba tare da la''akari da ingancin fasaharsa ba.'
  ]::text[]),
  ('introduction-claude-ai', 'cl6', 'bundle', 'fr', array[
    'La mémoire entre conversations est activée par défaut sur les comptes personnels : le contexte de lundi peut donc revenir. Mais elle retient ce qu''elle juge utile, pas ce que vous auriez choisi — et elle est désactivable. Pour un contexte qui doit être là à chaque fois, c''est le Project qui fait foi.',
    'Site, application mobile et application bureau mènent au même service et exigent tous une connexion. Anticiper ce point fait partie de l''organisation du travail sur le terrain.',
    'Format et exemple amélioreraient le résultat, mais ici l''obstacle est premier : la matière est absente. Sans vos notes, il ne peut qu''inventer une réunion plausible. Le contexte est l''ingrédient le plus souvent oublié.',
    'Elle renverse l''échange et fait apparaître les trous de votre consigne avant qu''ils ne produisent un texte à refaire. « Es-tu sûr ? » ne vaut rien, et « fais mieux » ou « sois plus professionnel » ne disent pas ce qu''il faut changer.',
    'La citation ne supprime pas l''erreur, elle la rend contrôlable en quelques minutes. C''est la différence entre une vérification que vous ferez réellement et une que vous remettrez à plus tard.',
    'La photo est la solution pour ce qui n''existe que sur papier, pas un équivalent. Quand Claude n''arrive à lire qu''une partie de l''image, il comble les passages manquants au lieu de vous signaler qu''il n''a pas pu les lire.',
    'Les deux critères doivent être réunis : que la tâche prenne du temps sans mobiliser votre expertise, et que vous soyez capable de juger le résultat. Ici le second manque — ce n''est pas du temps gagné, c''est du risque acheté.',
    'C''est en simplifiant qu''on perd les informations qui engagent. Une échéance ou un montant qui disparaît dans la reformulation transforme un message clair en message faux.',
    'Précis, récent et local : les trois facteurs de risque sont réunis. Les trois autres demandes portent sur une matière que vous fournissez ou sur une forme que vous jugez vous-même.',
    'C''est une donnée identifiante indirecte : le recoupement suffit. L''anonymisation prend quelques secondes et donne exactement le même travail. Un Project ne protège rien — on y dépose une fois, puis on oublie ce qui s''y trouve.'
  ]::text[]),
  ('introduction-claude-ai', 'cl6', 'bundle', 'en', array[
    'Memory across conversations is on by default on personal accounts, so Monday''s context can come back. But it keeps what it judges useful, not what you would have chosen — and it can be switched off. For context that must be there every time, the Project is what counts.',
    'Website, mobile app and desktop app reach the same service and all require a connection. Anticipating this is part of organizing field work.',
    'Format and example would improve the result, but the obstacle here comes first: the raw material is absent. Without your notes it can only invent a plausible meeting.',
    'It flips the exchange and exposes the holes in your instruction before they produce a text to redo. "Are you sure?" is worth nothing, and the other two do not say what to change.',
    'Quoting does not remove the error, it makes it checkable in minutes. That is the difference between a check you will actually do and one you will postpone.',
    'The photo is for what exists only on paper, not an equivalent. When image reading partly fails, gaps get filled instead of flagged.',
    'Both criteria must hold: the task takes time without using your expertise, and you can judge the result. The second is missing — that is not time saved, it is risk bought.',
    'Simplifying is precisely when binding information gets lost. A deadline or amount that disappears turns a clear message into a false one.',
    'Precise, recent and local: all three risk factors at once. The other three rest on material you supply or on a form you judge yourself.',
    'This is an indirect identifier: cross-referencing is enough. Anonymizing takes seconds and gives exactly the same work. A Project protects nothing — you upload once, then forget.'
  ]::text[]),
  ('introduction-claude-ai', 'cl6', 'bundle', 'ha', array[
    'An kunna tunani tsakanin tattaunawa tun asali a asusun mutum, don haka mahallin Litinin na iya dawowa. Amma yana rike abin da ya ga ya dace, ba abin da kai za ka zaba ba — kuma ana iya kashe shi. Ga mahallin da dole ya kasance kowane lokaci, Project shi ne abin dogaro.',
    'Shafi, manhajar waya da manhajar kwamfuta suna kaiwa ga sabis daya kuma duk suna bukatar intanet. Yin tsammanin wannan wani bangare ne na tsara aikin fili.',
    'Tsari da misali za su inganta sakamako, amma cikas na farko shi ne: babu kayan aiki. Ba tare da rubutunka ba, sai ya kirkiro taro mai kyan gani.',
    'Tana juya musaya tana fitar da gurbin umarninka kafin su samar da rubutun da za a sake yi. “Ka tabbata?” ba ta da daraja, sauran biyu ba sa fadin abin da za a sauya.',
    'Kawo tushe ba ya cire kuskure, yana sa a iya duba shi cikin mintuna. Wannan shi ne bambanci tsakanin tantancewar da za ka yi da wadda za ka jinkirta.',
    'Hoto na abin da ke kan takarda kadai ne, ba daidai da PDF ba. Idan karatun hoto ya gaza a wani sashe, ana cike gurbin maimakon sanarwa.',
    'Mizani biyu sai sun hadu: aikin ya dauki lokaci ba tare da kwarewarka ba, kuma kana iya hukunta sakamakon. Na biyu ya rasa — wannan ba lokaci ne aka tanada ba, hadari ne aka saya.',
    'A lokacin saukakawa ne ake rasa bayanan da ke daure. Wa’adi ko adadin da ya bace yana mai da sako bayyananne ya zama na karya.',
    'Madaidaici, sabo kuma na gida: abubuwa uku na hadari sun hadu. Sauran ukun sun dogara kan kayan da ka bayar ko siffar da kai kanka ke hukuntawa.',
    'Shaida ce ta kaikaice: hadewa ya isa. Cire sunaye yana daukar dakiku kuma yana bayar da aiki iri daya. Project ba ya kare komai — kana aika sau daya sannan ka manta.'
  ]::text[]),
  ('data-analysis', 'd6', 'bundle', 'fr', array[
    'C’est une étape de nettoyage (Leçon 1). Trois orthographes différentes seront comptées comme trois villages distincts, ce qui faussera tous vos indicateurs. Il faut harmoniser les noms avant tout calcul, et garder une copie du fichier brut.',
    'Le tableau croisé dynamique (Leçon 2) regroupe automatiquement les réponses par village et calcule la moyenne pour chacun. C’est l’outil fait pour produire des indicateurs agrégés sans calcul manuel ni risque d’erreur.',
    'Python avec pandas (Leçon 3) lit un CSV et automatise un traitement répétitif en quelques lignes réutilisables. C’est utile pour les tâches répétées, mais ce n’est pas obligatoire : un tableur suffit pour un petit projet. L’outil ne dispense jamais de vérifier les données ni de citer ses sources.',
    'Pour comparer des catégories (les villages), le graphique en barres est le plus lisible (Leçon 4). La courbe sert aux évolutions dans le temps. Un titre qui exprime le message rend le graphique encore plus utile.',
    'Signaler les limites (Leçon 5) renforce la crédibilité au lieu de l’affaiblir. Avec 40 réponses sur 200, le résultat ne représente pas l’ensemble des bénéficiaires. Le dire honnêtement, citer la source et documenter la méthode rendent le rapport vérifiable et digne de confiance.'
  ]::text[]),
  ('data-analysis', 'd6', 'bundle', 'en', array[
    'This is a cleaning step (Lesson 1). Three different spellings will be counted as three distinct villages, which will distort all your indicators. You must harmonize the names before any calculation, and keep a copy of the raw file.',
    'The pivot table (Lesson 2) automatically groups the responses by village and calculates the average for each. It is the tool built to produce aggregated indicators without manual calculation or risk of error.',
    'Python with pandas (Lesson 3) reads a CSV and automates repetitive processing in a few reusable lines. It is useful for repeated tasks, but it is not required: a spreadsheet is enough for a small project. The tool never removes the need to verify the data or cite your sources.',
    'To compare categories (the villages), the bar chart is the most readable (Lesson 4). The line chart is for change over time. A title that states the message makes the chart even more useful.',
    'Flagging limitations (Lesson 5) strengthens credibility instead of weakening it. With 40 responses out of 200, the result does not represent all beneficiaries. Saying so honestly, citing the source and documenting the method make the report verifiable and trustworthy.'
  ]::text[]),
  ('data-analysis', 'd6', 'bundle', 'ha', array[
    'Wannan mataki ne na tsabtacewa (Darasi 1). Rubutu uku daban-daban za a ƙidaya su a matsayin ƙauyuka uku daban-daban, wanda zai gurɓata dukkan alamominku. Dole ne ku daidaita sunayen kafin kowane lissafi, kuma ku ajiye kwafin fayil ɗin ɗanye.',
    'Tebur mai jujjuyawa (Darasi 2) yana haɗa amsoshin ta ƙauye ta atomatik kuma yana lissafin matsakaici ga kowanne. Shi ne kayan aikin da aka yi don samar da alamomi masu taƙaitawa ba tare da lissafi na hannu ko haɗarin kuskure ba.',
    'Python da pandas (Darasi 3) yana karanta CSV kuma yana sarrafa aiki mai maimaitawa cikin layuka kaɗan masu sake amfani. Yana da amfani ga ayyuka masu maimaitawa, amma ba tilas ba ne: tebur na bayanai ya isa ga ƙaramin aiki. Kayan aikin ba ya cire bukatar duba bayanan ko ambaton tushenku.',
    'Domin kwatanta nau''uka (ƙauyuka), hoton sanduna shi ne mafi sauƙin karatu (Darasi 4). Layin lanƙwasa yana aiki ga canje-canje a kan lokaci. Take da ke bayyana saƙon yana sanya hoton ya fi amfani.',
    'Nuna iyakoki (Darasi 5) yana ƙarfafa amincin maimakon raunana shi. Da amsoshi 40 daga cikin 200, sakamakon ba ya wakiltar dukkan masu amfana ba. Faɗin haka da gaskiya, ambaton tushen da rubuta tsarin aiki suna sanya rahoton ya zama tabbatacce kuma abin amincewa.'
  ]::text[]),
  ('creer-agents-ia', 'ag8', 'bundle', 'fr', array[
    'Un assistant répond quand on lui parle. Un agent reçoit un objectif, utilise des outils (recherche web, fichiers, e-mails) et travaille en boucle : observer, décider, agir, vérifier. La vitesse d’écriture ou le coût ne font pas la différence.',
    'La consigne demande d’abord trois questions, pour bien cerner le besoin, puis la fiche en six rubriques et la méthode la plus simple qui suffit. L’IA conçoit, vous décidez : elle ne crée ni n’envoie rien toute seule.',
    'La méthode 1 évite de réexpliquer son contexte à chaque conversation : les instructions et les fichiers de référence sont posés une fois, et l’agent s’en sert à chaque demande. L’horaire relève de la méthode 2, le numéro de messagerie de la méthode 5.',
    'Le déclencheur de la méthode 2, c’est l’horloge : « chaque lundi à 7 h », par exemple. Même une semaine chargée, le résultat arrive. Un formulaire envoyé déclenche plutôt un workflow (méthode 4), un message de client un agent persistant (méthode 5).',
    'Moins l’agent a d’accès, moins une erreur ou un détournement peut faire de dégâts. On lui donne seulement ce que la tâche exige, comme on confie à un livreur la clé du portail, pas celle de la maison. On ne partage jamais ses mots de passe.',
    'Un workflow de la méthode 4 démarre seul quand un événement arrive : un partenaire remplit le formulaire, et la suite d’étapes s’enchaîne (résumé, classement, ligne dans Google Sheets, brouillon, rappel). L’IA décide de certaines étapes, pas du démarrage.',
    'La transparence est une exigence de la version WhatsApp officielle et une question de confiance : le client doit savoir qu’il parle à un assistant automatique. Se faire passer pour Ibrahim ou promettre une remise serait trompeur.',
    'Tout ce qui engage la boutique passe par une validation humaine : Ibrahim reçoit la demande et approuve ou refuse. Une instruction peut se contourner ; la validation humaine bloque l’action tant que personne n’a dit oui.',
    'Les six pièces sont : la fiche agent, la méthode choisie et pourquoi, des captures, le tableau des dix tests, les garde-fous et le bilan. Des comptes gratuits et des données fictives suffisent ; mots de passe et vrais noms n’ont rien à faire dans un dossier.',
    'Le critère « sûr » exige des données minimales et uniquement fictives dans les essais. Utiliser de vrais noms expose des personnes qui n’ont rien demandé, même si l’agent est utile et bien choisi.'
  ]::text[]),
  ('creer-agents-ia', 'ag8', 'bundle', 'en', array[
    'An assistant answers when you talk to it. An agent receives a goal, uses tools (web search, files, e-mails) and works in a loop: observe, decide, act, check. Writing speed or cost is not what makes the difference.',
    'The prompt first asks for three questions, to pin down the need, then the six-section sheet and the simplest method that is enough. The AI designs, you decide: it does not create or send anything on its own.',
    'Method 1 saves you from re-explaining your context in every conversation: the instructions and reference files are set once, and the agent uses them with every request. A schedule belongs to method 2, a messaging number to method 5.',
    'The trigger of method 2 is the clock: “every Monday at 7 a.m.”, for example. Even in a busy week, the result arrives. A submitted form rather triggers a workflow (method 4), and a customer''s message a persistent agent (method 5).',
    'The less access the agent has, the less damage a mistake or a hijack can do. You give it only what the task requires, just as you hand a delivery person the gate key, not the house key. You never share your passwords.',
    'A method 4 workflow starts on its own when an event occurs: a partner fills in the form, and the chain of steps follows (summary, sorting, a row in Google Sheets, a draft, a reminder). The AI decides some of the steps, not the start.',
    'Transparency is a requirement of the official WhatsApp version and a matter of trust: the customer must know they are talking to an automated assistant. Pretending to be Ibrahim or promising a discount would be misleading.',
    'Anything that commits the shop goes through human approval: Ibrahim receives the request and approves or refuses it. An instruction can be bypassed; human approval blocks the action until someone says yes.',
    'The six parts are: the agent sheet, the chosen method and why, screenshots, the table of ten tests, the guardrails and the review. Free accounts and fictional data are enough; passwords and real names have no place in a file.',
    'The “safe” criterion requires minimal data and fictional data only in the trials. Using real names exposes people who asked for nothing, even if the agent is useful and well chosen.'
  ]::text[]),
  ('creer-agents-ia', 'ag8', 'bundle', 'ha', array[
    'Mataimaki yana amsawa idan an yi masa magana. Agent yana karbar manufa, yana amfani da kayan aiki (binciken yanar gizo, fayiloli, imel) kuma yana aiki a zagaye: lura, yanke shawara, aiki, dubawa. Saurin rubutu ko tsada ba su ne bambancin ba.',
    'Umarnin yana neman tambayoyi uku da farko, don fahimtar bukatar sosai, sannan takardar bayanin mai rubrik shida da mafi saukin hanyar da ta isa. AI tana tsarawa, ku ne ke yanke shawara: ba ta kirkira ko aika komai da kanta.',
    'Hanya ta 1 tana hana ku sake bayyana mahallinku a kowace tattaunawa: ana sa umarni da fayilolin tunani sau daya, kuma agent yana amfani da su a kowace bukata. Lokacin gudanarwa na hanya ta 2 ne, lambar manhajar sako kuma na hanya ta 5.',
    'Abin da ke tayar da hanya ta 2 shi ne agogo: « kowace Litinin da karfe 7 », misali. Ko a mako mai cike da aiki, sakamakon yana zuwa. Fom da aka aiko yana tayar da workflow (hanya ta 4), sakon kwastoma kuma agent na dindindin (hanya ta 5).',
    'Idan agent yana da karancin damar shiga, kuskure ko kwace ba za su iya yin barna mai yawa ba. Ana ba shi abin da aikin ke bukata kawai, kamar yadda ake ba mai kawo kaya makullin kofar gida ta waje, ba na cikin gida ba. Ba a taba raba kalmomin sirri.',
    'Workflow na hanya ta 4 yana farawa da kansa idan wani abu ya faru: abokin hulda ya cike fom, kuma jerin matakai suna biyo baya (takaitawa, rarrabawa, layi a Google Sheets, daftari, tunatarwa). AI tana yanke shawara kan wasu matakai, ba farawar ba.',
    'Bayyana gaskiya bukata ce ta sigar WhatsApp ta hukuma kuma batun amincewa ne: dole kwastoma ya san cewa yana magana da mataimaki na atomatik. Yin kamar shi ne Ibrahim ko alkawarin rangwame zai zama yaudara.',
    'Duk abin da ya shafi shagon yana wucewa ta amincewar dan adam: Ibrahim yana karbar bukatar kuma yana amincewa ko ya ki. Za a iya kauce wa umarni; amincewar dan adam tana toshe aikin har sai wani ya ce i.',
    'Sassa shida su ne: takardar bayanin agent, hanyar da aka zaba da dalili, hotunan allo, teburin gwaje-gwaje goma, matakan kariya da kimantawa. Asusun kyauta da bayanan kirkira sun isa; kalmomin sirri da sunayen gaske ba su da wuri a cikin fayil.',
    'Ma’aunin « amintacce » yana bukatar bayanai kadan da bayanan kirkira kawai a gwaje-gwaje. Amfani da sunayen gaske yana fallasa mutanen da ba su nemi komai ba, ko da agent yana da amfani kuma an zabe shi da kyau.'
  ]::text[]),
  ('ia-administration', 'ad5', 'bundle', 'fr', array[
    'C’est la règle de la Leçon 1 : ce que vous collez dans un outil grand public sort du service. Seuls des éléments anonymisés y entrent, avec des fonctions à la place des noms et des crochets à la place des numéros. La requête d’un usager, un projet non publié ou un document classé n’y entrent jamais.',
    'Comme dans la Leçon 2, un procès-verbal constate officiellement les débats et les décisions : rien que vos notes. Une décision qui « semble logique » mais n’apparaît pas dans vos notes se supprime, ou se fait confirmer par le président de séance.',
    'La Leçon 3 l’a montré : une synthèse peut se tromper, un résumé peut être daté. Seul le texte officiel fait foi, à condition qu’il soit toujours en vigueur, ni modifié ni abrogé. Chaque point de votre note se vérifie dans son article.',
    'C’est le geste de la Leçon 4 : l’IA peut se tromper ou arrondir sans le dire. Vous refaites chaque calcul vous-même et vous joignez le calcul au rapport, pour que votre hiérarchie puisse le contrôler. Un chiffre plausible n’est pas un chiffre vérifié.',
    'Un nom d’usager dans une pièce est l’une des trois erreurs qui font échouer un dossier : c’est le critère de confidentialité qui tombe. La belle présentation du dossier de Rahila ne compense pas cette faute.'
  ]::text[]),
  ('ia-administration', 'ad5', 'bundle', 'en', array[
    'This is the rule from Lesson 1: whatever you paste into a public tool leaves the service. Only anonymised elements go in, with job titles instead of names and square brackets instead of numbers. A user’s request, an unpublished draft or a classified document never go in.',
    'As in Lesson 2, minutes officially record discussions and decisions: nothing but your notes. A decision that “seems logical” but does not appear in your notes is deleted, or confirmed by the chair of the meeting.',
    'Lesson 3 showed it: a summary can be wrong, a digest can be out of date. Only the official text is authoritative, provided it is still in force, neither amended nor repealed. Every point in your note is checked against its article.',
    'This is the habit from Lesson 4: AI can make mistakes or round numbers without saying so. You redo every calculation yourself and attach it to the report, so that your hierarchy can check it. A plausible figure is not a verified figure.',
    'A user’s name in a document is one of the three mistakes that make a file fail: the confidentiality criterion falls. The fine presentation of Rahila’s file does not make up for this fault.'
  ]::text[]),
  ('ia-administration', 'ad5', 'bundle', 'ha', array[
    'Wannan ita ce ka’idar Darasi 1: abin da kuka manna a kayan aikin kowa da kowa yana fita daga sashen. Bayanan da aka boye sunaye kadai ke shiga, tare da mukamai a madadin sunaye da baka [ ] a madadin lambobi. Bukatar mai neman sabis, daftarin da ba a wallafa ba ko takardar sirri ba sa shiga ko kadan.',
    'Kamar a Darasi 2, procès-verbal yana tabbatar da muhawara da shawarwari a hukumance: bayanan ku kadai. Shawarar da « ta yi kama da ma’ana » amma ba ta cikin bayanan ku ana cire ta, ko a sa shugaban taro ya tabbatar da ita.',
    'Darasi 3 ya nuna haka: takaitawa na iya yin kuskure, wani bayani na iya tsufa. Rubutun hukuma kadai ke da magana ta karshe, muddin yana aiki har yanzu, ba a gyara shi ba kuma ba a soke shi ba. Ana tantance kowace aya ta takardar ku a cikin sashenta.',
    'Wannan ita ce dabi’ar Darasi 4: AI na iya yin kuskure ko zagaye lamba ba tare da ya fada ba. Kuna sake yin kowane lissafi da kanku kuma kuna hada shi da rahoton, domin shugabanninku su iya duba shi. Lambar da ta yi kama da gaskiya ba lambar da aka tantance ba ce.',
    'Sunan mai neman sabis a cikin takarda yana daya daga cikin kura-kurai uku da ke sa fayil ya fadi: ma’aunin sirri ne ya fadi. Kyakkyawan tsarin fayil din Rahila ba ya rufe wannan laifi.'
  ]::text[]),
  ('ia-expliquee-simplement', 'is7', 'bundle', 'fr', array[
    'La fiche projet compte cinq parties : problème, consignes, résultat, vérification, bilan. Elles tiennent sur une seule page, en phrases simples. Moins de parties laisserait des trous dans la démarche ; dix alourdiraient la fiche sans rien apporter.',
    'La vérification fait partie de la fiche : vous dites ce que vous avez contrôlé et auprès de qui, comme le réflexe « vérifier » de la Leçon 6. Votre photo n’apporte rien, le nom de vos clients est une donnée personnelle à ne jamais écrire, et la fiche tient sur une page, pas sur dix.',
    'Le projet D coche les cinq critères : un problème précis, une consigne complète avec relance, une vérification et un bilan. Le plan d’affaires livré tel quel, la liste d’outils ou la capture sans explication montrent seulement ce que la machine a produit, pas votre démarche : c’est l’erreur de Souleymane.',
    'Les données personnelles — noms, numéros de téléphone, mots de passe, informations de santé — n’ont rien à faire dans une consigne ni dans la fiche : c’est le réflexe « protéger » de la Leçon 6. Les relances, les consignes et le bilan, eux, sont justement ce qu’on attend.',
    'Le bilan dit ce qui a marché, ce qui n’a pas marché et ce que vous referez. Aïcha note ainsi que la version haoussa demandait une relecture, et qu’elle fera une version zarma, relue elle aussi : reconnaître une limite est une preuve de sérieux. Le bilan n’est jamais facultatif.',
    'Un assistant comme ChatGPT produit un texte nouveau (Leçon 1) en prédisant la suite la plus probable, grâce aux nombreux exemples vus pendant son entraînement (Leçon 2). Il ne connaît pas les horaires d’Aïcha : c’est à elle de les donner dans le contexte, sinon il risque d’en inventer.',
    'La bonne démarche combine deux leçons : une consigne en quatre blocs — rôle, contexte, tâche, format — comme dans la Leçon 4, puis une relance dans la même conversation, où l’assistant tient compte de ce qui précède, comme dans la Leçon 3. Quelques mots vagues ou une demande floue donnent une réponse générale, peu utile.',
    'Selon l’OIT (2023), citée dans la Leçon 5, l’IA générative transforme surtout des tâches, plus qu’elle ne supprime des métiers entiers. Ce qui prend de la valeur, c’est de savoir demander, vérifier et adapter au terrain. Et un diagnostic sur photo se confirme toujours avec un agent de vulgarisation.'
  ]::text[]),
  ('ia-expliquee-simplement', 'is7', 'bundle', 'en', array[
    'The project sheet has five parts: problem, prompts, result, verification, review. They fit on a single page, in simple sentences. Fewer parts would leave gaps in the approach; ten would make the sheet heavy without adding anything.',
    'Verification is part of the sheet: you say what you checked and with whom, like the “check” reflex from Lesson 6. Your photo adds nothing, your customers'' names are personal data you must never write down, and the sheet fits on one page, not ten.',
    'Project D ticks all five criteria: a specific problem, a complete prompt with a follow-up, a verification and a review. A business plan handed in as is, a list of tools or a screenshot with no explanation only show what the machine produced, not your approach: that is Souleymane''s mistake.',
    'Personal data — names, phone numbers, passwords, health information — has no place in a prompt or on the sheet: this is the “protect” reflex from Lesson 6. Follow-ups, prompts and the review, on the other hand, are exactly what is expected.',
    'The review states what worked, what did not work and what you will do again. Aïcha notes that the Hausa version needed proofreading, and that she will make a Zarma version, proofread as well: admitting a limit is a sign of seriousness. The review is never optional.',
    'An assistant like ChatGPT produces new text (Lesson 1) by predicting the most likely continuation, thanks to the many examples it saw during training (Lesson 2). It does not know Aïcha''s opening hours: she has to give them in the context, otherwise it may invent some.',
    'The right approach combines two lessons: a prompt in four blocks — role, context, task, format — as in Lesson 4, then a follow-up in the same conversation, where the assistant takes into account what came before, as in Lesson 3. A few vague words or a fuzzy request get a general, not very useful answer.',
    'According to the ILO (2023), cited in Lesson 5, generative AI mainly transforms tasks rather than wiping out entire jobs. What gains value is knowing how to ask, check and adapt to the local reality. And a diagnosis from a photo is always confirmed with an extension officer.'
  ]::text[]),
  ('ia-expliquee-simplement', 'is7', 'bundle', 'ha', array[
    'Takardar aiki tana da sassa biyar: matsala, umarni, sakamako, tabbatarwa, kimantawa. Suna kan shafi daya, da jimloli masu sauki. Idan sassan sun yi kasa da haka, za a sami gibi a cikin hanyar; goma kuwa za su nauyaya takardar ba tare da wani amfani ba.',
    'Tabbatarwa sashe ce ta takardar: kuna fadin abin da kuka duba da wanda kuka tambaya, kamar dabi’ar « tabbatarwa » ta Darasi 6. Hotonku ba ya kara komai, sunayen kwastomominku bayanan sirri ne da bai kamata a rubuta ba, kuma takardar shafi daya ce, ba goma ba.',
    'Aiki D ya cika sharudda biyar: matsala bayyananniya, cikakken umarni tare da sake tambaya, tabbatarwa da kimantawa. Shirin kasuwanci da aka mika kamar yadda yake, jerin kayan aiki, ko hoton allo ba tare da bayani ba, suna nuna abin da na’ura ta samar ne kawai, ba hanyar da kuka bi ba: wannan shi ne kuskuren Souleymane.',
    'Bayanan sirri — sunaye, lambobin waya, kalmomin sirri, bayanan lafiya — ba su da wuri a cikin umarni ko a takardar aiki: wannan ita ce dabi’ar « kariya » ta Darasi 6. Sake tambayoyi, umarni da kimantawa kuwa, su ne ainihin abin da ake so.',
    'Kimantawa tana fadin abin da ya yi aiki, abin da bai yi aiki ba, da abin da za ku sake yi. Aïcha ta rubuta cewa sigar Hausa tana bukatar a sake karantawa, kuma za ta yi sigar Zarma wadda ita ma za a sake karantawa: amincewa da iyaka alamar himma ce. Kimantawa ba ta taba zama zabi ba.',
    'Mataimaki kamar ChatGPT yana samar da sabon rubutu (Darasi 1) ta hanyar hasashen abin da ya fi yiwuwa ya biyo baya, saboda misalai masu yawa da ya gani lokacin horo (Darasi 2). Bai san lokutan bude shagon Aïcha ba: ita ce za ta ba da su a cikin mahalli, in ba haka ba zai iya kirkirar wasu.',
    'Hanya madaidaiciya tana hada darussa biyu: umarni mai sassa hudu — rawa, mahalli, aiki, tsari — kamar a Darasi 4, sannan sake tambaya a cikin hira daya, inda mataimakin yake la’akari da abin da aka fada a baya, kamar a Darasi 3. Kalmomi kadan marasa ma’ana ko bukata maras bayyana suna kawo amsa ta gaba daya, marar amfani sosai.',
    'A cewar OIT (ILO, 2023), wadda aka ambata a Darasi 5, AI mai samar da abubuwa yana canza ayyuka musamman, fiye da kawar da sana’o’i gaba daya. Abin da ke kara daraja shi ne sanin yadda ake tambaya, tabbatarwa da daidaitawa da yanayin wuri. Kuma gano cuta ta hoto ana tabbatar da shi koyaushe a wurin jami’in fadakarwar noma.'
  ]::text[]),
  ('outils-ia-gratuits', 'og7', 'bundle', 'fr', array[
    'La Leçon 1 l’a posé : la tâche d’abord. Une tâche réelle de votre semaine se relie à une famille (assistants, recherche sourcée, image, audio, documents), et c’est seulement ensuite que l’on choisit un outil dans cette famille. Partir de l’outil à la mode, de la nouveauté ou d’un abonnement, c’est choisir avant de savoir ce dont on a besoin.',
    'L’application n’est pas le modèle (Leçon 1). L’application est la fenêtre dans laquelle vous tapez ; le modèle d’IA est ce qui produit la réponse, derrière. Ce repère explique les Leçons 5 et 6 : certains modèles ouverts se téléchargent et tournent sur votre propre appareil, sans l’application en ligne.',
    'La Leçon 2 a montré la méthode : une seule consigne, mot pour mot, dans une nouvelle conversation à chaque fois, puis la grille (consigne respectée, rien d’inventé, clarté, langue). Le nombre de téléchargements, un avis ou un conseil disent ce qui plaît aux autres, pas ce qui marche pour votre tâche.',
    'Un numéro ne prouve rien (Leçon 3) : on ouvre la source et on se demande qui parle, quand, et si c’est bien écrit dedans. Un article ancien peut donner une date périmée. Votre preuve doit être la page officielle de l’organisme concerné, notée avec son lien et sa date de vérification.',
    'La Leçon 4 l’a montré : payer ajoute des fonctions, pas une protection automatique. Une bonne règle de données tient en une phrase et ne laisse aucune exception : ni nom, ni numéro, ni photo de client dans un assistant en ligne. Vous l’écrivez dans votre dossier, puis vous la respectez.',
    'Le meilleur modèle est celui que votre appareil supporte (Leçon 5). Sur un téléphone limité, on prend le plus petit modèle proposé et on le télécharge une seule fois, en wifi, pour économiser ses données. Ensuite, il répond en mode avion. Un gros modèle saturerait le téléphone ou ne tournerait pas.',
    'Le « B » vient de l’anglais billion, milliard (Leçon 6) : « 4B » signifie environ quatre milliards de paramètres. Plus ce nombre est grand, plus le modèle demande de mémoire vive. Avant de télécharger, vous vérifiez donc la mémoire vive libre de votre ordinateur ; si elle manque, le modèle devient lent ou ne se charge pas.',
    'Le projet évalue un raisonnement, pas une collection. Même avec des IA installées, un dossier sans test, sans raison et sans plan B ne remplit pas les critères « choix testé » et « plan B ». Il revient pour être complété : peu d’outils bien choisis valent mieux qu’une longue liste.'
  ]::text[]),
  ('outils-ia-gratuits', 'og7', 'bundle', 'en', array[
    'Lesson 1 set the rule: the task first. A real task from your week links to a family (assistants, sourced search, image, audio, documents), and only then do you choose a tool within that family. Starting from the trendy tool, the newest app or a subscription means choosing before knowing what you need.',
    'The app is not the model (Lesson 1). The app is the window you type into; the AI model is what produces the answer, behind it. This landmark explains Lessons 5 and 6: some open models can be downloaded and run on your own device, without the online app.',
    'Lesson 2 showed the method: a single prompt, word for word, in a new conversation each time, then the grid (prompt followed, nothing invented, clarity, language). The number of downloads, a review or advice tell you what others like, not what works for your task.',
    'A number proves nothing (Lesson 3): you open the source and ask who is speaking, when, and whether it is really written there. An old article may give an outdated date. Your evidence must be the official page of the organisation concerned, noted with its link and the date you checked it.',
    'Lesson 4 showed it: paying adds features, not automatic protection. A good data rule fits in one sentence and leaves no exception: no customer name, number or photo in an online assistant. You write it in your file, then you stick to it.',
    'The best model is the one your device can handle (Lesson 5). On a limited phone, you take the smallest model offered and download it only once, over wifi, to save your mobile data. After that, it answers in airplane mode. A big model would fill up the phone or would not run.',
    'The “B” stands for billion (Lesson 6): “4B” means about four billion parameters. The bigger this number, the more RAM the model needs. Before downloading, you therefore check your computer’s free RAM; if there is not enough, the model becomes slow or does not load.',
    'The project assesses reasoning, not a collection. Even with installed AIs, a file with no test, no reason and no plan B does not meet the “tested choice” and “plan B” criteria. It is sent back to be completed: a few well-chosen tools are worth more than a long list.'
  ]::text[]),
  ('outils-ia-gratuits', 'og7', 'bundle', 'ha', array[
    'Darasi 1 ya kafa ka’idar: aikin farko. Aikin gaske daga makon ku yana danganta da rukuni (mataimakan AI, bincike mai majiya, hoto, sauti, takardu), sannan kawai ake zabar kayan aiki a cikin wannan rukuni. Farawa da kayan aikin da ake yayi, sabuwar manhaja ko biyan kudin rajista yana nufin zabi kafin a san abin da ake bukata.',
    'Manhaja ba ita ce samfurin AI ba (Darasi 1). Manhaja ita ce tagar da kuke rubutu a ciki; samfurin AI shi ne ke samar da amsa, a baya. Wannan alama tana bayyana Darasi 5 da 6: wasu samfura na budadden tushe ana iya sauke su su yi aiki a na’urarku, ba tare da manhajar kan layi ba.',
    'Darasi 2 ya nuna hanyar: umarni guda, kalma bayan kalma, a sabuwar tattaunawa kowane lokaci, sannan teburin (an bi umarni, babu kirkira, saukin fahimta, harshe). Yawan saukewa, ra’ayi ko shawara suna nuna abin da wasu ke so, ba abin da ke aiki ga aikinku ba.',
    'Lamba ba ta tabbatar da komai ba (Darasi 3): kuna bude majiyar ku tambayi wa ke magana, yaushe, kuma shin da gaske an rubuta haka a ciki. Tsohon labari na iya ba da kwanan watan da ya wuce. Hujjarku dole ne ta zama shafin hukuma na kungiyar da abin ya shafa, tare da mahadarsa da ranar da kuka tantance shi.',
    'Darasi 4 ya nuna: biya yana kara ayyuka, ba kariya ta kai tsaye ba. Dokar bayanai mai kyau tana cikin jumla daya kuma ba ta barin wani kebewa: babu suna, lamba ko hoton abokin ciniki a cikin mataimakin AI na kan layi. Kuna rubuta ta a fayil dinku, sannan ku bi ta.',
    'Mafi kyawun samfuri shi ne wanda na’urarku za ta iya dauka (Darasi 5). A waya mai iyakantaccen sarari, ana daukar mafi kankantar samfurin da aka gabatar a sauke shi sau daya kawai, ta wifi, don tattalin data. Bayan haka, yana amsawa a yanayin jirgin sama. Babban samfuri zai cika wayar ko ba zai yi aiki ba.',
    '« B » ya fito ne daga kalmar Turanci billion, wato biliyan (Darasi 6): « 4B » na nufin kusan biliyan hudu na sigogi. Idan wannan adadi ya fi girma, samfurin yana bukatar karin RAM. Kafin sauke shi, saboda haka, kuna duba sararin RAM na kwamfutarku; idan bai isa ba, samfurin zai yi jinkiri ko ba zai loda ba.',
    'Aikin yana kimanta tunani, ba tarin abubuwa ba. Ko da akwai AI da aka girka, fayil ba tare da gwaji, dalili da zabi na biyu ba bai cika ma’aunin « zabin da aka gwada » da « zabi na biyu » ba. Zai dawo don a cika shi: kayan aiki kadan da aka zaba da kyau sun fi dogon jeri.'
  ]::text[]);

-- Retire les corrigés déjà publiés dans lesson_content (ils passent dans app_private).
update public.karatou_courses c
set lesson_content = c.lesson_content
from public.karatou_modules m
where m.id = c.module_id
  and c.lesson_content is not null
  and app_private.karatou_is_final_assessment(m.slug, c.id);
