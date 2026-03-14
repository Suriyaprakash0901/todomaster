import { test, expect } from '@playwright/test';

test.describe('Add Todo', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.fill('#username', process.env.USER_NAME || 'Suriya');
    await page.fill('#password', process.env.USER_PASSWORD || '1234');
    await page.click('#login-button');
    await expect(page).toHaveURL(/.*todo$/);
  });

  test('adding a single todo', async ({ page }) => {
    await page.fill('#new-todo-input', 'Buy milk');
    await page.click('#add-todo-button');

    const items = page.getByTestId('todo-item');
    await expect(items).toHaveCount(1);
    await expect(items.nth(0)).toContainText('Buy milk');
  });

  test('adding multiple todos', async ({ page }) => {
    const todos = ['Buy milk', 'Walk the dog', 'Read a book'];
    for (const todo of todos) {
      await page.fill('#new-todo-input', todo);
      await page.click('#add-todo-button');
    }

    const items = page.getByTestId('todo-item');
    await expect(items).toHaveCount(todos.length);
    for (let i = 0; i < todos.length; i++) {
      await expect(items.nth(i)).toContainText(todos[i]);
    }
  });

  test('empty input should not add todo', async ({ page }) => {
    const itemsBefore = await page.getByTestId('todo-item').count();

    await page.click('#add-todo-button');
    await page.fill('#new-todo-input', '   ');
    await page.click('#add-todo-button');

    const itemsAfter = await page.getByTestId('todo-item').count();
    expect(itemsAfter).toBe(itemsBefore);
  });

  test('todo appears in list after adding', async ({ page }) => {
    await page.fill('#new-todo-input', 'Learn Playwright');
    await page.click('#add-todo-button');

    const items = page.getByTestId('todo-item');
    await expect(items).toContainText(['Learn Playwright']);
  });
});

