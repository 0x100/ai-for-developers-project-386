import { expect, test } from "@playwright/test";

test("гость бронирует время, владелец видит запись", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Выбрать встречу" }).click();
  await page.getByRole("button", { name: /Рабочая сессия/ }).click();
  const dates = page.getByRole("group", { name: "Дата" }).getByRole("button");
  await expect(dates).toHaveCount(14);
  await dates.nth(1).click();
  await page.getByRole("button", { name: "10:00", exact: true }).click();
  await page.getByLabel("Псевдоним").fill("Лис");
  await page.getByRole("button", { name: "Подтвердить запись" }).click();
  await expect(page.getByRole("heading", { name: "Вы записаны" })).toBeVisible();
  await expect(page.getByText(/10:00–11:00/)).toBeVisible();
  await page.getByRole("link", { name: "Владельцу" }).click();
  const meeting = page.getByRole("listitem").filter({ hasText: "Лис" });
  await expect(meeting).toContainText("Рабочая сессия");
  await expect(meeting).toContainText("10:00–11:00");
});

test("две вкладки выбирают пересекающиеся слоты", async ({ page, context }) => {
  const other = await context.newPage();
  await page.goto("/#types");
  await page.getByRole("button", { name: /Рабочая сессия/ }).click();
  await page.getByRole("button", { name: "10:00", exact: true }).click();
  await other.goto("/#types");
  await other.getByRole("button", { name: /Консультация/ }).click();
  await other.getByRole("button", { name: "10:30", exact: true }).click();
  await page.getByLabel("Псевдоним").fill("Сова");
  await page.getByRole("button", { name: "Подтвердить запись" }).click();
  await expect(page.getByRole("heading", { name: "Вы записаны" })).toBeVisible();

  await other.getByLabel("Псевдоним").fill("Кит");
  await other.getByRole("button", { name: "Подтвердить запись" }).click();
  await expect(other.getByRole("alert")).toContainText(/занят/);
  await expect(other.getByRole("button", { name: "10:30", exact: true })).toHaveCount(0);
  await expect(other.getByRole("button", { name: "11:00", exact: true })).toBeEnabled();
});
