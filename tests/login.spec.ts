import { test, expect } from '@playwright/test';

test.describe('Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('successful login with correct credentials', async ({ page }) => {
    await page.fill('#username', process.env.USER_NAME || 'Suriya');
    await page.fill('#password', process.env.USER_PASSWORD || '1234');
    await page.click('#login-button');

    await expect(page).toHaveURL(/.*todo$/);
  });

  test('failed login with wrong password', async ({ page }) => {
    await page.fill('#username', process.env.USER_NAME || 'Suriya');
    await page.fill('#password', 'wrong-password');
    await page.click('#login-button');

    await expect(page.locator('#error-message')).toHaveText(
      'Incorrect username or password.',
    );
    await expect(page).not.toHaveURL(/.*todo$/);
  });

  test('failed login with empty fields', async ({ page }) => {
    await page.click('#login-button');

    await expect(page.locator('#error-message')).toHaveText(
      'Please enter both username and password.',
    );
  });

  test('redirect to todo page after login', async ({ page }) => {
    await page.fill('#username', process.env.USER_NAME || 'Suriya');
    await page.fill('#password', process.env.USER_PASSWORD || '1234');
    await page.click('#login-button');

    await expect(page).toHaveURL(/.*todo$/);
  });
});

