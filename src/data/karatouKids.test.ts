import { describe, expect, it } from 'vitest';
import { hasAuthoredLesson, loadAuthoredLesson, localizeModule } from './localizedContent';
import { KIDS_RUBRIQUE_ID, modules, rubriques } from './mockData';
import type { Language } from './translations';

const LANGS: Language[] = ['fr', 'en', 'ha'];

// Karatou Kids : l'espace jeunes (10–18 ans). Deux modules de trois leçons.
const KIDS_MODULES = [
  { slug: 'kids-securite-en-ligne', ids: ['ks1', 'ks2', 'ks3'] },
  { slug: 'kids-ia-et-moi', ids: ['km1', 'km2', 'km3'] },
];

describe('Karatou Kids', () => {
  it('la rubrique est publiee et regroupe les deux modules', () => {
    const rubrique = rubriques.find((r) => r.id === KIDS_RUBRIQUE_ID);
    expect(rubrique?.status).toBe('published');
    const slugs = modules.filter((m) => m.rubriqueId === KIDS_RUBRIQUE_ID).map((m) => m.slug);
    expect(slugs).toEqual(KIDS_MODULES.map((m) => m.slug));
  });

  KIDS_MODULES.forEach(({ slug, ids }) => {
    describe(slug, () => {
      it('le catalogue declare les memes lecons que le registre, traduites en EN et HA', () => {
        const module = modules.find((m) => m.slug === slug);
        expect(module, 'module absent de mockData').toBeDefined();
        if (!module) return;
        expect(module.courses.map((c) => c.id)).toEqual(ids);
        expect(module.lessons).toBe(ids.length);
        expect(module.isFree).toBe(true);
        for (const lang of ['en', 'ha'] as Language[]) {
          const localized = localizeModule(module, lang);
          expect(localized.title, `${slug}/${lang} titre`).not.toBe(module.title);
          localized.courses.forEach((course, i) => {
            expect(course.title, `${slug}/${lang} ${course.id}`).not.toBe(module.courses[i].title);
          });
        }
      });

      ids.forEach((id, index) => {
        LANGS.forEach((lang) => {
          it(`${id}/${lang} est coherent`, async () => {
            expect(hasAuthoredLesson(slug, id), `${id} absent du registre`).toBe(true);
            const lesson = await loadAuthoredLesson(slug, id, lang);
            expect(lesson, `${id}/${lang} absent du registre`).not.toBeNull();
            if (!lesson) return;
            expect(lesson.id).toBe(id);
            expect(lesson.lessonNumber).toBe(index + 1);
            expect(lesson.objective.trim().length).toBeGreaterThan(0);
            expect(lesson.content.length).toBe(4);
            lesson.content.forEach((bloc) => {
              expect(bloc.body).not.toContain('**');
              expect(bloc.title).not.toMatch(/^\d+\.\s/);
              const paragraphs = bloc.body.split('\n\n').length;
              expect(paragraphs).toBeGreaterThanOrEqual(2);
              expect(paragraphs).toBeLessThanOrEqual(3);
            });
            expect(lesson.practice.instructions.length).toBe(3);
            expect(lesson.practice.observation.trim().length).toBeGreaterThan(0);
            expect(lesson.reflection).toContain('?');
            expect(lesson.glossary.length).toBe(6);
            expect(lesson.quiz.length).toBe(5);
            lesson.quiz.forEach((q, qi) => {
              const keys = q.options.map((o) => o.key);
              expect(keys, `${id}/${lang} q${qi} options`).toEqual(['A', 'B', 'C', 'D']);
              expect(keys, `${id}/${lang} q${qi} reponse hors options`).toContain(q.answer);
              expect(q.explanation.trim().length).toBeGreaterThan(0);
            });
            expect(new Set(lesson.quiz.map((q) => q.answer)).size).toBeGreaterThan(2);
            // aucun identifiant interne dans le texte visible
            const visible = JSON.stringify({ ...lesson, id: '' });
            expect(visible).not.toMatch(/\bk[sm][1-3]\b/);
            // jamais de numero de telephone dans un contenu pour enfants
            expect(visible).not.toMatch(/\d{2}[ .]?\d{2}[ .]?\d{2}[ .]?\d{2}/);
            // convention du depot : haoussa sans lettres crochetees
            if (lang === 'ha') expect(visible).not.toMatch(/[ƙɗɓƴƘƊƁƳ]/);
          });
        });
      });

      it('les quiz sont identiques dans les trois langues (memes bonnes reponses)', async () => {
        for (const id of ids) {
          const answers = await Promise.all(
            LANGS.map(async (lang) => (await loadAuthoredLesson(slug, id, lang))?.quiz.map((q) => q.answer).join('')),
          );
          expect(new Set(answers).size, `${id} : reponses differentes selon la langue`).toBe(1);
        }
      });
    });
  });
});
