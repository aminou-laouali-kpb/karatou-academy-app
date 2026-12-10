import { test, expect, Page } from '@playwright/test';
import { demoLogin } from './helpers';

// Lesson d1 of the free data-analysis module: the demo learner has no progress there.
const LESSON = '/learn/data-analysis/d1';

/** Answers every question of the open quiz; returns the correct letters it saw. */
async function answerQuiz(page: Page, letters: string[] | null): Promise<string[]> {
  const seen: string[] = [];
  const total = await page.getByRole('radiogroup').locator('..').locator('button.rounded-full').count();
  for (let index = 0; index < total; index += 1) {
    const group = page.getByRole('radiogroup');
    const options = group.getByRole('radio');
    const wanted = letters?.[index];
    if (wanted) {
      await group.locator(`input[value="${wanted}"]`).check();
    } else {
      await options.first().check();
    }
    await page.getByRole('button', { name: 'Valider ma réponse' }).click();
    const feedback = page.getByText(/Bonne réponse !|Mauvaise réponse\. La bonne réponse est/);
    const text = (await feedback.textContent()) ?? '';
    const match = text.match(/est ([A-Z])\./);
    seen.push(match ? match[1] : wanted ?? (await options.first().getAttribute('value')) ?? 'A');
    if (index < total - 1) await page.getByRole('button', { name: /Question suivante/ }).click();
  }
  return seen;
}

test.describe('Lesson completion requires passing the quiz', () => {
  test('"Marquer terminée" sends to the quiz until 70 % is reached', async ({ page }) => {
    await demoLogin(page, 'learner');
    await page.goto(LESSON);

    const markDone = page.getByRole('button', { name: 'Marquer terminée' });
    await markDone.click();
    // Not completed: the learner is taken to the quiz with the rule explained.
    await expect(page.getByText('Réussissez le quiz (70 % de bonnes réponses) pour terminer cette leçon.')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Déjà terminée' })).toHaveCount(0);

    // First pass reveals the expected answers; the retake applies them.
    const correct = await answerQuiz(page, null);
    const retake = page.getByRole('button', { name: 'Recommencer le quiz' });
    if (await retake.isVisible()) {
      await retake.click();
      await answerQuiz(page, correct);
    }
    await expect(page.getByText(/Quiz réussi/)).toBeVisible();

    await page.getByRole('button', { name: 'Marquer terminée' }).click();
    await expect(page.getByRole('button', { name: 'Déjà terminée' })).toBeVisible();
  });
});

test.describe('Certificate lookup page', () => {
  test('/verify (address printed on PDFs) offers an ID field instead of a 404', async ({ page }) => {
    await page.goto('/verify');
    await expect(page.getByRole('heading', { name: 'Vérifier un certificat' })).toBeVisible();
    await page.getByLabel('Identifiant du certificat').fill('ka-2026-ai-pn001');
    await page.getByRole('button', { name: 'Vérifier', exact: true }).click();
    await expect(page).toHaveURL(/\/verify\/KA-2026-AI-PN001$/);
    await expect(page.getByRole('heading', { name: 'Certificat Vérifié' })).toBeVisible();
  });
});

test.describe('Final assessment', () => {
  test('ships without answers and is graded once, at the end', async ({ page }) => {
    await demoLogin(page, 'learner');
    await page.goto('/learn/data-analysis/d6');

    await page.getByRole('button', { name: 'Marquer terminée' }).click();
    await expect(page.getByText(/^Évaluation finale : répondez à toutes les questions/)).toBeVisible();
    // No per-question correction: nothing in the page knows the answers.
    await expect(page.getByRole('button', { name: 'Valider ma réponse' })).toHaveCount(0);

    const submit = page.getByRole('button', { name: 'Envoyer mes réponses' });
    const dots = page.getByRole('button', { name: /^Question \d+$/ });
    const total = await dots.count();
    expect(total).toBeGreaterThan(1);
    for (let index = 0; index < total; index += 1) {
      await expect(submit).toBeDisabled();
      await dots.nth(index).click();
      await page.getByRole('radiogroup').getByRole('radio').first().check();
    }
    await submit.click();

    // Demo mode has no server to grade against; production goes through
    // karatou_submit_final_assessment (scripts/verify-final-assessments.sql).
    await expect(page.getByText(/Quiz réussi — mode démonstration/)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Déjà terminée' })).toBeVisible();
  });
});
