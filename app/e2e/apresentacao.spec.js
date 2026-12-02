const { test, expect } = require('@playwright/test');

test('o login abre a tela de apresentação com a capa', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('link', { name: 'Sobre o aplicativo' }).click();
  await expect(page).toHaveURL(/\/sobre$/);
  await expect(page.getByRole('img', { name: 'Capa do aplicativo: uma menina de cabelos cacheados lendo um livro em uma biblioteca' }).last()).toBeVisible();
  await expect(page.getByText('Trabalho de conclusão do curso Técnico em Análise e Desenvolvimento de Sistemas')).toBeVisible();
});
