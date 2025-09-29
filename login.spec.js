import { test, expect } from '@playwright/test';

const baseURL = 'https://serverest.dev';

test('Login e captura de token', async ({ request }) => {
  const email = `qa${Date.now()}@teste.com`;

  // 1. Criar usuário
  const user = await request.post(`${baseURL}/usuarios`, {
    data: {
      nome: "Usuário Login",
      email,
      password: "123456",
      administrador: "true"
    }
  });

  expect(user.ok()).toBeTruthy();

  // 2. Fazer login
  const login = await request.post(`${baseURL}/login`, {
    data: {
      email,
      password: "123456"
    }
  });

  expect(login.ok()).toBeTruthy();
  const body = await login.json();

  // Captura do token
  expect(body).toHaveProperty("authorization");
  console.log("Token gerado:", body.authorization);
});
