import { test, expect } from '@playwright/test';

async function loginAndSeedTodos(page) {
  await page.goto('/');
  await page.fill('#username', process.env.USER_NAME || 'Suriya');
  await page.fill('#password', process.env.USER_PASSWORD || '1234');
  await page.click('#login-button');
  await expect(page).toHaveURL(/.*todo$/);

  await page.fill('#new-todo-input', 'Active 1');
  await page.click('#add-todo-button');
  await page.fill('#new-todo-input', 'Active 2');
  await page.click('#add-todo-button');
  await page.fill('#new-todo-input', 'Completed 1');
  await page.click('#add-todo-button');

  const items = page.getByTestId('todo-item');
  await items.nth(2).locator('input.todo-checkbox').check();
}

test.describe('Filter Todo', () => {
  test('active filter shows only incomplete todos', async ({ page }) => {
    await loginAndSeedTodos(page);

    await page.click('#filter-active');

    const items = page.getByTestId('todo-item');
    const count = await items.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const checkbox = items.nth(i).locator('input.todo-checkbox');
      await expect(checkbox).not.toBeChecked();
    }
  });

  test('completed filter shows only completed todos', async ({ page }) => {
    await loginAndSeedTodos(page);

    await page.click('#filter-completed');

    const items = page.getByTestId('todo-item');
    const count = await items.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const checkbox = items.nth(i).locator('input.todo-checkbox');
      await expect(checkbox).toBeChecked();
    }
  });

  test('all filter shows everything', async ({ page }) => {
    await loginAndSeedTodos(page);

    await page.click('#filter-all');

    const items = page.getByTestId('todo-item');
    await expect(items).toHaveCount(3);
  });
});

