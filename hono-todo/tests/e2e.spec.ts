import { test, expect } from '@playwright/test';

const TARGET_URL = process.env.TARGET_URL || 'http://localhost:25174';

test('Todo App E2E Flow', async ({ page }) => {
  await page.goto(TARGET_URL);

  // 1. Add Todo
  const newTodoInput = page.locator('input[placeholder="New Todo"]');
  const addButton = page.locator('button:has-text("Add")');
  
  await newTodoInput.fill('Buy coffee');
  await addButton.click();

  // Verify added
  const todoItem = page.locator('li').filter({ hasText: 'Buy coffee' });
  await expect(todoItem).toBeVisible();

  // 2. Toggle Todo
  // Hono implementation: 
  // <button onClick={() => toggleTodo(todo)}>{todo.completed ? "✅" : "⬜"}</button>
  const toggleButton = todoItem.locator('button').first(); 
  await toggleButton.click();
  await expect(toggleButton).toHaveText('✅');

  // 3. Delete Todo
  // <button onClick={() => deleteTodo(todo.id)}>🗑️</button>
  const deleteButton = todoItem.locator('button').last(); // Assuming delete is the last button in list item
  await deleteButton.click();

  // Verify deleted
  await expect(todoItem).not.toBeVisible();
});
