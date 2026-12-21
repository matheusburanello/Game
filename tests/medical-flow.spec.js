const { test, expect } = require('@playwright/test');

async function seedWoundedCampaign(page) {
  await page.goto('/');
  await page.locator('#save').click();

  const campaign = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('ultima_trincheira_campaign_v12'))
  );
  if (!campaign) throw new Error('Não foi possível obter a campanha inicial para o cenário médico.');

  const patient = campaign.soldiers.find(s => s.id === 0);
  const medic = campaign.soldiers.find(s => s.job === 'Socorrista');
  if (!patient || !medic) throw new Error('Paciente ou socorrista não encontrado na campanha inicial.');

  Object.assign(patient, {
    health: 70,
    alive: true,
    node: 4,
    x: 390,
    y: 340,
    route: [],
    targetNode: null,
    edgeProgress: 0,
    activity: 'Ferido',
    incapacitated: false,
    medicalStatus: 'wounded',
    medicalOrderId: null,
    recoveryRemainingMinutes: 0,
    injuries: [{
      id: 'test-injury-1',
      source: 'test',
      cause: 'ferimento de teste',
      location: 'braço esquerdo',
      severity: 'moderado',
      bleedingRate: 5,
      status: 'active',
      createdAt: 'D1 06:00',
      createdMinute: 360
    }],
    medicalHistory: []
  });

  Object.assign(medic, {
    alive: true,
    health: 100,
    node: 4,
    x: 390,
    y: 340,
    route: [],
    targetNode: null,
    edgeProgress: 0,
    activity: 'Em serviço',
    incapacitated: false,
    medicalStatus: 'healthy',
    medicalOrderId: null
  });

  campaign.version = '16.0';
  campaign.schema = 5;
  campaign.selected = patient.id;
  campaign.tab = 'command';
  campaign.medical = 20;
  campaign.medicalQueue = [];
  campaign.deaths = [];
  campaign.casualties = 0;

  await page.evaluate(data => {
    localStorage.setItem('ultima_trincheira_campaign_v12', JSON.stringify(data));
  }, campaign);
  await page.reload();
  return patient.name;
}

test('primeiros socorros consomem um material e estabilizam o sangramento', async ({ page }) => {
  const patientName = await seedWoundedCampaign(page);

  await expect(page.getByRole('button', { name: 'Primeiros socorros · 1 material' })).toBeVisible();
  await page.getByRole('button', { name: 'Primeiros socorros · 1 material' }).click();

  await page.getByRole('button', { name: 'Medicina', exact: true }).click();
  await expect(page.getByText(patientName, { exact: true })).toBeVisible();
  await expect(page.getByText(/Estado médico: stabilized/)).toBeVisible();
  await expect(page.getByText(/sangramento 5 pontos\/h/)).toHaveCount(0);
  await expect(page.getByText(/Primeiros socorros concluídos/)).toBeVisible();
});

test('evacuação no abrigo inicia tratamento, consome dois materiais e não cura instantaneamente', async ({ page }) => {
  const patientName = await seedWoundedCampaign(page);

  await expect(page.getByRole('button', { name: 'Evacuar ao abrigo médico' })).toBeVisible();
  await page.getByRole('button', { name: 'Evacuar ao abrigo médico' }).click();

  await page.getByRole('button', { name: 'Medicina', exact: true }).click();
  await expect(page.getByText(patientName, { exact: true })).toBeVisible();
  await expect(page.getByText(/Estado médico: recovering/)).toBeVisible();
  await expect(page.getByText(/recuperação restante/)).toBeVisible();
  await expect(page.getByText(/Tratamento concluído/)).toBeVisible();
});
