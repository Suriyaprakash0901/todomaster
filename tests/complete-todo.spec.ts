import { test, expect } from '@playwright/test';

async function loginAndGoToTodos(page) {
  await page.goto('/');
  await page.fill('#username', process.env.USER_NAME || 'Suriya');
  await page.fill('#password', process.env.USER_PASSWORD || '1234');
  await page.click('#login-button');
  await expect(page).toHaveURL(/.*todo$/);
}

test.describe('Complete Todo', () => {
  test('clicking checkbox marks todo as complete', async ({ page }) => {
    await loginAndGoToTodos(page);

    await page.fill('#new-todo-input', 'Complete me');
    await page.click('#add-todo-button');

    const item = page.getByTestId('todo-item').nth(0);
    const checkbox = item.locator('input.todo-checkbox');

    await checkbox.check();

    await expect(checkbox).toBeChecked();
  });

  test('completed todo shows strikethrough', async ({ page }) => {
    await loginAndGoToTodos(page);

    await page.fill('#new-todo-input', 'Styled completion');
    await page.click('#add-todo-button');

    const item = page.getByTestId('todo-item').nth(0);
    const checkbox = item.locator('input.todo-checkbox');
    const text = item.locator('.todo-text');

    await checkbox.check();

    await expect(text).toHaveClass(/completed/);
  });
});

