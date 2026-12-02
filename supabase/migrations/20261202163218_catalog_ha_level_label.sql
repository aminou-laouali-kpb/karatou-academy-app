-- Niveau « Débutant » en haoussa : « Mai farawa » (celui qui commence), comme
-- l'app mobile, plutôt que « Mafari » (le commencement).
update public.karatou_modules
set translations = jsonb_set(translations, '{ha,level}', '"Mai farawa"'::jsonb)
where translations -> 'ha' ->> 'level' = 'Mafari';
