-- Non-régression : évaluations finales corrigées côté serveur
-- (20261211190000_final_assessments_server_side.sql).
--
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f scripts/verify-final-assessments.sql
--
-- Transaction annulée à la fin : rien ne reste. Crée un compte auth.users
-- éphémère : à lancer en local ou en staging.

begin;

insert into auth.users (id, email) values ('00000000-0000-4000-9000-0000000000f2', 'final@assessment.probe');
insert into public.karatou_modules (id, slug, title, status) values ('fa-probe', 'fa-probe', 'Module FA', 'published');
insert into public.karatou_courses (id, module_id, title, status) values
  ('fap1', 'fa-probe', 'Évaluation finale', 'published'),
  ('fap0', 'fa-probe', 'Leçon ordinaire', 'published');
insert into app_private.karatou_final_assessments (module_slug, course_id) values ('fa-probe', 'fap1');

do $test$
declare
  v_quiz jsonb := '[
    {"question":"Q1","options":[{"key":"A","text":"a"},{"key":"B","text":"b"}],"answer":"B","explanation":"E1"},
    {"question":"Q2","options":[{"key":"A","text":"a"},{"key":"D","text":"d"}],"answer":"A","explanation":"E2"},
    {"question":"Q3","options":[{"key":"C","text":"c"},{"key":"B","text":"b"}],"answer":"C","explanation":"E3"}
  ]';
  v_content jsonb;
  v_keys text[];
  v_row record;
  v_admin jsonb;
  i integer;
begin
  -- Enregistrement depuis le CMS : les corrigés quittent lesson_content.
  update public.karatou_courses
  set lesson_content = jsonb_build_object('fr', jsonb_build_object('title', 'T', 'quiz', v_quiz),
                                          'en', jsonb_build_object('title', 'T', 'quiz', v_quiz))
  where id = 'fap1';
  select lesson_content into v_content from public.karatou_courses where id = 'fap1';
  if v_content::text like '%"answer"%' or v_content::text like '%"explanation"%' then
    raise exception 'ÉCHEC : corrigés restés dans lesson_content : %', v_content;
  end if;
  if jsonb_array_length(v_content -> 'fr' -> 'quiz') <> 3 or v_content -> 'fr' -> 'quiz' -> 0 ->> 'question' <> 'Q1' then
    raise exception 'ÉCHEC : questions perdues : %', v_content;
  end if;
  select answers into v_keys from app_private.karatou_quiz_keys
  where course_id = 'fap1' and source = 'cms' and lang = 'fr';
  if v_keys is distinct from array['B', 'A', 'C'] then
    raise exception 'ÉCHEC : corrigé CMS = %', v_keys;
  end if;

  -- Ré-enregistrement sans corrigés (éditeur sans réponses) : corrigé conservé ;
  -- une réponse modifiée remplace l'ancienne.
  update public.karatou_courses set lesson_content = lesson_content where id = 'fap1';
  update public.karatou_courses
  set lesson_content = jsonb_set(lesson_content, '{fr,quiz,1,answer}', '"D"')
  where id = 'fap1';
  select answers into v_keys from app_private.karatou_quiz_keys
  where course_id = 'fap1' and source = 'cms' and lang = 'fr';
  if v_keys is distinct from array['B', 'D', 'C'] then
    raise exception 'ÉCHEC : corrigé après ré-enregistrement = %', v_keys;
  end if;

  -- 1er enregistrement CMS d'une langue sans corrigé : celui du bundle est repris.
  insert into app_private.karatou_quiz_keys (module_slug, course_id, source, lang, answers)
  values ('fa-probe', 'fap1', 'bundle', '*', array['C', 'B', 'A']);
  insert into app_private.karatou_quiz_explanations (module_slug, course_id, source, lang, explanations)
  values ('fa-probe', 'fap1', 'bundle', 'ha', array['H1', 'H2', 'H3']);
  update public.karatou_courses
  set lesson_content = lesson_content || jsonb_build_object('ha', jsonb_build_object('title', 'T', 'quiz',
    (select jsonb_agg(q - 'answer' - 'explanation') from jsonb_array_elements(v_quiz) q)))
  where id = 'fap1';
  if (select answers from app_private.karatou_quiz_keys
      where course_id = 'fap1' and source = 'cms' and lang = 'ha') is distinct from array['C', 'B', 'A']
     or (select explanations from app_private.karatou_quiz_explanations
         where course_id = 'fap1' and source = 'cms' and lang = 'ha') is distinct from array['H1', 'H2', 'H3'] then
    raise exception 'ÉCHEC : corrigé du bundle non repris pour ha';
  end if;
  delete from app_private.karatou_quiz_keys where course_id = 'fap1' and source = 'bundle';
  update public.karatou_courses set lesson_content = lesson_content - 'ha' where id = 'fap1';

  -- Une leçon ordinaire garde ses corrigés (correction immédiate).
  update public.karatou_courses
  set lesson_content = jsonb_build_object('fr', jsonb_build_object('title', 'T', 'quiz', v_quiz))
  where id = 'fap0';
  if (select lesson_content -> 'fr' -> 'quiz' -> 0 ->> 'answer' from public.karatou_courses where id = 'fap0') <> 'B' then
    raise exception 'ÉCHEC : leçon ordinaire privée de ses corrigés';
  end if;

  perform set_config('request.jwt.claims',
    '{"sub":"00000000-0000-4000-9000-0000000000f2","role":"authenticated","app_metadata":{}}', true);
  perform set_config('role', 'authenticated', true);

  -- Échec : score seul, ni détail ni explications.
  select * into v_row from public.karatou_submit_final_assessment('fa-probe', 'fap1', 'fr', array['A', 'A', 'B']);
  if v_row.status <> 'failed' or v_row.correct <> 0 or v_row.total <> 3
     or v_row.results is not null or v_row.explanations is not null then
    raise exception 'ÉCHEC : échec mal rendu : %', row_to_json(v_row);
  end if;

  -- Réussite : détail et explications de la langue.
  select * into v_row from public.karatou_submit_final_assessment('fa-probe', 'fap1', 'fr', array['B', 'd', 'C']);
  if v_row.status <> 'passed' or v_row.correct <> 3
     or v_row.results is distinct from array[true, true, true]
     or v_row.explanations is distinct from array['E1', 'E2', 'E3'] then
    raise exception 'ÉCHEC : réussite mal rendue : %', row_to_json(v_row);
  end if;
  if not exists (select 1 from public.karatou_learner_progress
                 where user_id = '00000000-0000-4000-9000-0000000000f2' and course_id = 'fap1') then
    raise exception 'ÉCHEC : progression non enregistrée';
  end if;

  -- Réservé aux évaluations finales.
  begin
    perform public.karatou_submit_final_assessment('fa-probe', 'fap0', 'fr', array['B', 'A', 'C']);
    raise exception 'ÉCHEC : leçon ordinaire acceptée';
  exception when invalid_parameter_value then null;
  end;

  -- 10 tentatives par 24 h (2 déjà faites).
  for i in 1..8 loop
    perform public.karatou_submit_quiz('fa-probe', 'fap1', 'fr', array['A', 'A', 'B']);
  end loop;
  select * into v_row from public.karatou_submit_final_assessment('fa-probe', 'fap1', 'fr', array['B', 'D', 'C']);
  if v_row.status <> 'rate_limited' then
    raise exception 'ÉCHEC : 11e tentative acceptée : %', row_to_json(v_row);
  end if;

  -- Corrigés de l'éditeur : administrateurs seulement.
  begin
    perform public.karatou_admin_final_quiz('fap1');
    raise exception 'ÉCHEC : corrigés rendus à un apprenant';
  exception when insufficient_privilege then null;
  end;
  perform set_config('request.jwt.claims',
    '{"sub":"00000000-0000-4000-9000-0000000000f2","role":"authenticated","app_metadata":{"role":"platform_admin"}}', true);
  v_admin := public.karatou_admin_final_quiz('fap1');
  if v_admin -> 'fr' -> 'answers' <> '["B","D","C"]'::jsonb
     or v_admin -> 'en' -> 'explanations' <> '["E1","E2","E3"]'::jsonb
     or v_admin ? 'ha' then
    raise exception 'ÉCHEC : corrigés éditeur = %', v_admin;
  end if;

  perform set_config('role', session_user, true);
  raise notice 'évaluations finales : PASS';
end
$test$;

rollback;
