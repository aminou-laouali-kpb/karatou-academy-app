import { test, expect } from '@playwright/test';

test.describe('Legal pages', () => {
  test('privacy policy is reachable without login', async ({ page }) => {
    await page.goto('/privacy');
    await expect(page.getByRole('heading', { name: 'Politique de confidentialité' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'https://policies.google.com/privacy' })).toBeVisible();
  });

  test('terms of service is reachable without login', async ({ page }) => {
    await page.goto('/terms');
    await expect(page.getByRole('heading', { name: "Conditions d'utilisation" })).toBeVisible();
    await expect(page.getByRole('link', { name: 'https://www.youtube.com/t/terms' })).toBeVisible();
  });

  test('account deletion shows its steps and a ready-made email without login', async ({ page }) => {
    await page.goto('/delete-account');
    await expect(page.getByRole('heading', { level: 1, name: 'Supprimer votre compte Karatou Academy' })).toBeVisible();
    await expect(page.locator('ol > li')).toHaveCount(5);
    await expect(page.getByRole('link', { name: 'Écrire pour supprimer mon compte' })).toHaveAttribute(
      'href',
      /^mailto:contact@karatou\.academy\?subject=Suppression/,
    );
    await expect(page.getByRole('heading', { name: 'Ce qui est supprimé' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Ce qui est conservé, et combien de temps' })).toBeVisible();
  });

  test('support is reachable without login, in the three languages', async ({ page }) => {
    await page.goto('/support');
    await expect(page.getByRole('heading', { level: 1, name: 'Aide et contact' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'contact@karatou.academy' })).toHaveAttribute(
      'href',
      'mailto:contact@karatou.academy',
    );
    await page.getByRole('button', { name: 'English' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Help and contact' })).toBeVisible();
    await page.getByRole('button', { name: 'Hausa' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Taimako da tuntuɓa' })).toBeVisible();
  });

  test('the home page footer leads to support, which leads to account deletion', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('contentinfo').getByRole('link', { name: 'Aide et contact' }).click();
    await expect(page).toHaveURL(/\/support$/);
    await page.getByRole('navigation').getByRole('link', { name: 'Supprimer mon compte' }).click();
    await expect(page).toHaveURL(/\/delete-account$/);
  });
});
