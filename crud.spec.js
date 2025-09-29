import { test, expect } from '@playwright/test';

const baseURL = 'https://serverest.dev';

test.describe.serial('CRUD Usuário - API Serverest', () => {
  let userId;

  test('Criar usuário', async ({ request }) => {
    const response = await request.post(`${baseURL}/usuarios`, {
      data: {
        nome: "Teste QA",
        email: `qa${Date.now()}@teste.com`,
        password: "123456",
        administrador: "true"
      }
    });

    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.message).toBe("Cadastro realizado com sucesso");
    userId = body._id;
  });

  test('Consultar usuário pelo ID', async ({ request }) => {
    const response = await request.get(`${baseURL}/usuarios/${userId}`);
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body._id).toBe(userId);
  });

  test('Editar usuário', async ({ request }) => {
    const response = await request.put(`${baseURL}/usuarios/${userId}`, {
      data: {
        nome: "Teste QA Editado",
        email: `qaeditado${Date.now()}@teste.com`,
        password: "654321",
        administrador: "true"
      }
    });

    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.message).toBe("Registro alterado com sucesso");
  });

  test('Deletar usuário', async ({ request }) => {
    const response = await request.delete(`${baseURL}/usuarios/${userId}`);
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.message).toBe("Registro excluído com sucesso");
  });
});
