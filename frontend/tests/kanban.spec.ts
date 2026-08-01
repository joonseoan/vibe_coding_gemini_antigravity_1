import { test, expect } from "@playwright/test";

test.describe("Kanban Project Manager Application", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    // Wait for client mounting
    await page.waitForSelector('[data-testid="column-col-backlog"]');
  });

  test("should render the single board with 5 fixed columns and pre-populated cards", async ({ page }) => {
    await expect(page.locator("h1")).toContainText("Kanban Project Manager");

    const columns = ["col-backlog", "col-todo", "col-inprogress", "col-review", "col-done"];
    for (const colId of columns) {
      const columnEl = page.locator(`[data-testid="column-${colId}"]`);
      await expect(columnEl).toBeVisible();
    }

    // Verify initial cards render
    await expect(page.locator('[data-testid="card-card-1"]')).toBeVisible();
    await expect(page.locator('[data-testid="card-card-3"]')).toBeVisible();
    await expect(page.locator('[data-testid="card-card-5"]')).toBeVisible();
  });

  test("should rename a column title inline", async ({ page }) => {
    const editBtn = page.locator('[data-testid="edit-column-btn-col-backlog"]');
    await editBtn.click({ force: true });

    const input = page.locator('[data-testid="column-title-input-col-backlog"]');
    await input.fill("Ideas & Planning");
    await input.press("Enter");

    const columnTitle = page.locator('[data-testid="column-title-col-backlog"]');
    await expect(columnTitle).toHaveText("Ideas & Planning");
  });

  test("should add a new card to a column", async ({ page }) => {
    const addBtn = page.locator('[data-testid="add-card-btn-col-todo"]');
    await addBtn.click();

    await expect(page.locator('[data-testid="add-card-form"]')).toBeVisible();

    await page.locator('[data-testid="card-title-input"]').fill("Automated E2E Test Task");
    await page.locator('[data-testid="card-details-input"]').fill("Testing Playwright integration workflow.");

    await page.locator('[data-testid="submit-card-btn"]').click();

    // Verify modal closes and new card appears
    await expect(page.locator('[data-testid="add-card-form"]')).not.toBeVisible();
    await expect(page.getByText("Automated E2E Test Task")).toBeVisible();
    await expect(page.getByText("Testing Playwright integration workflow.")).toBeVisible();
  });

  test("should delete an existing card from a column", async ({ page }) => {
    await expect(page.locator('[data-testid="card-card-1"]')).toBeVisible();

    const deleteBtn = page.locator('[data-testid="delete-card-card-1"]');
    await deleteBtn.click();

    await expect(page.locator('[data-testid="card-card-1"]')).not.toBeVisible();
  });
});
