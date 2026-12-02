const { test, expect } = require('@playwright/test');

// Os serviços de CEP e de cidades são simulados, para o teste não depender da internet.
test.beforeEach(async ({ page }) => {
  await page.route('https://viacep.com.br/**', (rota) =>
    rota.fulfill({ json: { logradouro: 'Avenida Paulista', localidade: 'São Paulo', uf: 'SP' } }));
  await page.route('https://servicodados.ibge.gov.br/**', (rota) =>
    rota.fulfill({ json: [{ nome: 'São Paulo' }] }));
});

test('cadastro completo, das 7 etapas até a Home', async ({ page }) => {
  await page.goto('/cadastro/dados');
  await page.getByRole('textbox', { name: 'Nome completo' }).fill('Maria da Silva');
  await page.getByRole('textbox', { name: 'E-mail' }).fill('maria.e2e@email.com');
  await page.getByRole('textbox', { name: 'Senha' }).fill('123456');
  await page.getByRole('button', { name: 'Próximo' }).click();

  // Etapa 2: o CEP preenche a rua pela consulta.
  await expect(page.getByText('Etapa 2 de 7')).toBeVisible();
  await page.getByRole('textbox', { name: 'CEP' }).fill('01310100');
  await expect(page.getByRole('textbox', { name: 'Rua' })).toHaveValue('Avenida Paulista');
  await page.getByRole('textbox', { name: 'Número' }).fill('1000');
  await page.getByRole('button', { name: 'Próximo' }).click();

  // Etapa 3: gêneros.
  await expect(page.getByText('Etapa 3 de 7')).toBeVisible();
  await page.getByRole('checkbox', { name: 'Romance' }).click();
  await page.getByRole('button', { name: 'Próximo' }).click();

  // Etapa 4: recebimento físico.
  await expect(page.getByText('Etapa 4 de 7')).toBeVisible();
  await page.getByRole('checkbox', { name: 'Quero receber livros físicos' }).click();
  await page.getByRole('button', { name: 'Próximo' }).click();

  // Etapa 5 e Termos: sem aceitar, o botão não avança.
  await expect(page.getByText('Etapa 5 de 7')).toBeVisible();
  await page.getByRole('button', { name: 'Próximo' }).click();
  await page.getByRole('button', { name: 'Aceitar e continuar' }).click();
  await expect(page.getByText('Marque a caixa "Li e aceito os Termos e Políticas" para continuar.')).toBeVisible();
  await page.getByRole('checkbox', { name: 'Li e aceito os Termos e Políticas' }).click();
  await page.getByRole('button', { name: 'Aceitar e continuar' }).click();

  // Etapa 6: confirmação e criação da conta.
  await expect(page.getByText('Etapa 6 de 7')).toBeVisible();
  await page.getByRole('button', { name: 'Confirmar cadastro' }).click();

  // Etapa 7: sucesso e entrada na Home.
  await expect(page.getByText('Cadastro concluído com sucesso!')).toBeVisible();
  await page.getByRole('button', { name: 'Ir para Home' }).click();
  await expect(page).toHaveURL(/\/home$/);
});

test('senha curta e e-mail já cadastrado não avançam a etapa 1', async ({ page }) => {
  await page.goto('/cadastro/dados');
  await page.getByRole('textbox', { name: 'Nome completo' }).fill('Maria da Silva');
  await page.getByRole('textbox', { name: 'E-mail' }).fill('teste@biblioteca.com');
  await page.getByRole('textbox', { name: 'Senha' }).fill('123');
  await page.getByRole('button', { name: 'Próximo' }).click();
  await expect(page.getByText('Este e-mail já tem cadastro. Volte e use Entrar.')).toBeVisible();
  await expect(page.getByText('A senha precisa ter pelo menos 6 caracteres.')).toBeVisible();
  await expect(page).toHaveURL(/\/cadastro\/dados$/);
});
