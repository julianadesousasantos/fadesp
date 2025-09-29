import { test, expect } from '@playwright/test';

const baseURL = 'https://serverest.dev';

test('Ping na API Serverest', async ({ request }) => {
  const response = await request.get(`${baseURL}/usuarios`);
  expect(response.ok()).toBeTruthy();
  console.log("Status da API:", response.status());
});
