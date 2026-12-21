const { test, expect } = require('@playwright/test');

test('V16.0 inicia, renderiza o mapa e não lança exceções', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  await page.goto('/');
  await expect(page).toHaveTitle(/A Última Trincheira — V16\.0/);

  const canvas = page.locator('#map');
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

test('aba Medicina abre mesmo sem feridos', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Medicina', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Posto médico e triagem' })).toBeVisible();
  await expect(page.getByText('Nenhum soldado ferido no momento.')).toBeVisible();
});

test('abas principais continuam navegáveis', async ({ page }) => {
  await page.goto('/');
  for (const tab of ['Comando', 'Companhia', 'Relações', 'Relatórios', 'Suprimentos', 'Medicina']) {
    await page.getByRole('button', { name: tab, exact: true }).click();
    await expect(page.locator('[data-tab]').filter({ hasText: tab })).toHaveClass(/active/);
  }
});
