import { test, expect } from '@playwright/test';

const TARGET_URL = process.env.TARGET_URL || 'http://localhost:25173';

test.beforeEach(async ({ page }) => {
  page.on('console', msg => console.log(`BROWSER LOG: ${msg.text()}`));
  page.on('pageerror', err => console.log(`BROWSER ERROR: ${err}`));
});

test('Todo App E2E Flow', async ({ page }) => {
  await page.goto(TARGET_URL);
  console.log(await page.content());

  // 1. Add Todo
  const newTodoInput = page.locator('input[name="title"]');
  const addButton = page.locator('button:has-text("Add")');
  
  await newTodoInput.fill('Buy milk');
  await addButton.click();

  // Verify added
  const todoItem = page.locator('li').filter({ hasText: 'Buy milk' });
  await expect(todoItem).toBeVisible();

  // 2. Toggle Todo
  const toggleButton = todoItem.locator('button[value="toggle"]');
  await toggleButton.click();
  // RR7 example uses line-through class for completed items or button text change
  // Based on implementation: {todo.completed ? "✅" : "⬜"}
  await expect(toggleButton).toHaveText('✅');

  // 3. Delete Todo
  const deleteButton = todoItem.locator('button[value="delete"]');
  await deleteButton.click();

  // Verify deleted
  await expect(todoItem).not.toBeVisible();
});
