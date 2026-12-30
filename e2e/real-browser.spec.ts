// Comportamenti che jsdom può solo approssimare.
import { expect, test, type Page } from "@playwright/test";

const open = (page: Page, story: string) => page.goto(`/iframe.html?viewMode=story&id=${story}`);

test("switch sm: pointer target is at least 24px tall", async ({ page }) => {
  await open(page, "components-switch--small");
  const control = page.getByRole("switch");
  const box = (await control.boundingBox())!;
  const x = box.x + box.width / 2;
  await page.mouse.click(x, box.y - 1.5);
  const before = await control.getAttribute("aria-checked");
  await page.mouse.click(x, box.y + box.height + 1.5);
  await expect(control).not.toHaveAttribute("aria-checked", before!);
});

test("forced colors: bars and selected tab stay visible", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await open(page, "components-barchart--default");
  const bar = page.locator("figure [aria-hidden=true] span span").first();
  const colors = await bar.evaluate((el) => [
    getComputedStyle(el).backgroundColor,
    getComputedStyle(document.body).backgroundColor,
  ]);
  expect(colors[0]).not.toBe(colors[1]);

  await open(page, "components-tabs--automatic");
  await expect(page.getByRole("tab", { selected: true })).toHaveCSS("border-bottom-width", "2px");
  await expect(page.getByRole("tab", { selected: false }).first()).toHaveCSS(
    "border-bottom-width",
    "0px",
  );
});

test("reduced motion: the dialog opens without a visible animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "components-modal--default");
  await page.getByRole("button", { name: "Open Modal" }).click();
  const duration = await page
    .getByRole("dialog")
    .evaluate((el) => parseFloat(getComputedStyle(el).animationDuration));
  expect(duration).toBeLessThan(0.001);
});

test("drawer in the demo page: Tab stays inside and focus returns", async ({ page }) => {
  await open(page, "examples-workspace--default");
  const trigger = page.getByRole("button", { name: "Settings" });
  await trigger.press("Enter");
  const dialog = page.getByRole("dialog");
  for (const key of [...Array(8).fill("Tab"), ...Array(8).fill("Shift+Tab")]) {
    await page.keyboard.press(key);
    await expect(dialog.locator(":focus")).toHaveCount(1);
  }
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("form with several errors: focus, error border and recovery", async ({ page }) => {
  await open(page, "components-field--several-errors");
  const email = page.getByRole("textbox", { name: "Email" });
  const fields = [
    email,
    page.getByRole("combobox", { name: "Plan" }),
    page.getByRole("textbox", { name: "Message" }),
  ];
  const borderColor = (field: (typeof fields)[number]) =>
    field.evaluate((el) => getComputedStyle(el).borderColor);
  const normal = await borderColor(email);

  await page.getByRole("button", { name: "Send" }).click();
  await expect(email).toBeFocused();
  const errorColor = await page
    .getByText("Choose a plan.")
    .evaluate((el) => getComputedStyle(el).color);
  for (const field of fields) {
    await expect(field).toHaveAttribute("aria-invalid", "true");
    await field.hover();
    await expect(field).toHaveCSS("border-color", errorColor);
  }

  await email.fill("name@example.com");
  await expect(email).not.toHaveAttribute("aria-invalid");
  await expect(page.getByText("Enter an email address")).toHaveCount(0);
  await expect(email).toHaveCSS("border-color", normal);

  await page.getByRole("button", { name: "Send" }).click();
  await expect(fields[1]).toBeFocused();
});
