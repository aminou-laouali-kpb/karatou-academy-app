-- B2 : séries oubliées par le rattrapage historique.
--
-- 20261124090400 a inséré l'XP historique directement dans karatou_xp_events,
-- sans passer par app_private.karatou_apply_xp : les jours d'activité passés
-- n'ont donc jamais compté dans la série. Un apprenant actif trois jours de
-- suite autour de la mise en service pouvait se retrouver avec une plus longue
-- série de 2 et sans le badge « Série de 3 ».
--
-- On recalcule les suites de jours consécutifs (« gaps and islands ») à partir
-- du journal : jours d'activité (mêmes motifs que karatou_apply_xp) et jours
-- couverts par un gel. Correction à sens unique, rejouable sans effet :
--   * longest_streak ne fait que monter ;
--   * current_streak monte seulement si la suite recalculée se termine au
--     last_active_date déjà enregistré (on ne ressuscite pas une série
--     interrompue, et on ne touche pas à last_active_date) ;
--   * les badges de série sont attribués d'après la plus longue suite.

with days as (
  select distinct e.user_id, e.local_date as d
  from public.karatou_xp_events e
  where e.reason in ('lesson_completed', 'lesson_bonus', 'lesson_replay', 'review_session', 'streak_freeze')
), islands as (
  select user_id, d, d - (row_number() over (partition by user_id order by d))::integer as grp
  from days
), runs as (
  select user_id, max(d) as last_day, count(*)::integer as len
  from islands
  group by user_id, grp
), per_user as (
  select user_id,
         max(len) as max_run,
         max(last_day) as last_day,
         (array_agg(len order by last_day desc))[1] as last_run
  from runs
  group by user_id
)
update public.karatou_learner_stats s
set longest_streak = greatest(s.longest_streak, p.max_run),
    current_streak = case
      when s.last_active_date = p.last_day then greatest(s.current_streak, p.last_run)
      else s.current_streak
    end,
    updated_at = now()
from per_user p
where p.user_id = s.user_id
  and (p.max_run > s.longest_streak
       or (s.last_active_date = p.last_day and p.last_run > s.current_streak));

do $streak_badges$
declare
  r record;
begin
  for r in select s.user_id, s.longest_streak from public.karatou_learner_stats s where s.longest_streak >= 3 loop
    perform app_private.karatou_award_badge(r.user_id, 'streak_3');
    if r.longest_streak >= 7 then perform app_private.karatou_award_badge(r.user_id, 'streak_7'); end if;
    if r.longest_streak >= 30 then perform app_private.karatou_award_badge(r.user_id, 'streak_30'); end if;
    if r.longest_streak >= 100 then perform app_private.karatou_award_badge(r.user_id, 'streak_100'); end if;
  end loop;
end
$streak_badges$;
