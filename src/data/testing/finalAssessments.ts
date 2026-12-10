// Test-only: never import this from application code. The answer keys and
// explanations of the final assessments must stay out of the browser bundle.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { LessonContent } from '../lessonContent';
import { loadAuthoredLesson } from '../localizedContent';
import { Language } from '../translations';

export interface FinalAssessmentKey {
  answers: string[];
  explanations: Record<Language, string[]>;
}

export const FINAL_ASSESSMENTS = JSON.parse(
  readFileSync(resolve(__dirname, '../../../supabase/final-assessments.json'), 'utf8')
) as Record<string, FinalAssessmentKey>;

export const finalAssessmentLessonKeys = Object.keys(FINAL_ASSESSMENTS);

/**
 * The bundled lesson with its server-side key merged back in, so content tests
 * can check final assessments like any other quiz.
 */
export async function loadLessonWithKeys(
  moduleSlug: string,
  courseId: string,
  lang: Language
): Promise<LessonContent | null> {
  const lesson = await loadAuthoredLesson(moduleSlug, courseId, lang);
  const final = FINAL_ASSESSMENTS[`${moduleSlug}/${courseId}`];
  if (!lesson || !final) return lesson;
  return {
    ...lesson,
    quiz: lesson.quiz.map((question, index) => ({
      ...question,
      answer: final.answers[index],
      explanation: final.explanations[lang][index],
    })),
  };
}
