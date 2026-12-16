const { test, expect } = require('@playwright/test');

test('V16.0 inicia, renderiza o mapa e não lança exceções', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  await page.goto('/');
  await expect(page).toHaveTitle(/A Última Trincheira — V16\.0/);

  const canvas = page.locator('canvas').first();
  await expect(canvas).toBeVisible();
  const dimensions = await canvas.evaluate(el => ({
    width: el.width,
    height: el.height,
    rect: el.getBoundingClientRect().toJSON()
  }));
  expect(dimensions.width).toBeGreaterThan(0);
  expect(dimensions.height).toBeGreaterThan(0);
  expect(dimensions.rect.width).toBeGreaterThan(0);
  expect(pageErrors).toEqual([]);
});

test('aba Medicina abre e apresenta as ações médicas', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Medicina' }).click();
  await expect(page.getByText(/Primeiros socorros/i)).toBeVisible();
  await expect(page.getByText(/Evacuar/i)).toBeVisible();
});

test('abas principais continuam navegáveis', async ({ page }) => {
  await page.goto('/');
  for (const tab of ['Comando', 'Companhia', 'Relações', 'Relatórios', 'Suprimentos', 'Medicina']) {
    await page.getByRole('button', { name: tab, exact: true }).click();
    await expect(page.getByRole('button', { name: tab, exact: true })).toBeVisible();
  }
});
