const { test, expect } = require('@playwright/test');

async function entrar(page, email) {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'E-mail' }).fill(email);
  await page.getByRole('textbox', { name: 'Senha' }).fill('123456');
  await page.getByRole('button', { name: 'Entrar' }).click();
}

test('participa de um clube e envia mensagem no chat', async ({ page }) => {
  await entrar(page, 'teste@biblioteca.com');
  await expect(page).toHaveURL(/\/home$/, { timeout: 15_000 });

  await page.goto('/clube');
  await page.getByRole('button', { name: 'Participar' }).first().click();
  await expect(page).toHaveURL(/\/clube-detalhe\/classicos$/);

  await expect(page.getByText('Agenda de encontros e leituras')).toBeVisible();
  await page.getByRole('textbox', { name: 'Mensagem' }).fill('Olá, pessoal');
  await page.getByRole('button', { name: 'Enviar mensagem' }).click();
  await expect(page.getByText('Olá, pessoal')).toBeVisible();
});

test('com a conta indisponível, o login mostra a tela de serviço indisponível', async ({ page }) => {
  await entrar(page, 'indisponivel@teste.com');
  await expect(page).toHaveURL(/\/erro-servico$/, { timeout: 15_000 });
  await expect(page.getByText('O sistema está temporariamente indisponível. Tente novamente mais tarde.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Tentar novamente' })).toBeVisible();
});
