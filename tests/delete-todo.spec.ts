import { test, expect } from '@playwright/test';

async function loginAndAddTodos(page, texts: string[]) {
  await page.goto('/');
  await page.fill('#username', process.env.USER_NAME || 'Suriya');
  await page.fill('#password', process.env.USER_PASSWORD || '1234');
  await page.click('#login-button');
  await expect(page).toHaveURL(/.*todo$/);

  for (const text of texts) {
    await page.fill('#new-todo-input', text);
    await page.click('#add-todo-button');
  }
}

test.describe('Delete Todo', () => {
  test('deleting a todo removes it from list', async ({ page }) => {
    await loginAndAddTodos(page, ['Task A']);

    const items = page.getByTestId('todo-item');
    await expect(items).toHaveCount(1);

    await items.nth(0).getByRole('button', { name: 'Delete' }).click();

    await expect(page.getByTestId('todo-item')).toHaveCount(0);
  });

  test("deleting one todo doesn't affect others", async ({ page }) => {
    await loginAndAddTodos(page, ['Task A', 'Task B', 'Task C']);

    const items = page.getByTestId('todo-item');
    await expect(items).toHaveCount(3);

    await items.nth(1).getByRole('button', { name: 'Delete' }).click();

    const remaining = page.getByTestId('todo-item');
    await expect(remaining).toHaveCount(2);
    await expect(remaining).not.toContainText(['Task B']);
  });
});

