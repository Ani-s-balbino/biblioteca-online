// Configuração de lint do aplicativo (regras oficiais do Expo + React Native).
const { defineConfig } = require('eslint/config');
const expo = require('eslint-config-expo/flat');

// Globais dos testes (Jest), para não marcar describe/test/expect como erro.
const globaisJest = {
  describe: 'readonly', test: 'readonly', it: 'readonly', expect: 'readonly',
  beforeEach: 'readonly', afterEach: 'readonly', beforeAll: 'readonly', afterAll: 'readonly', jest: 'readonly',
  __dirname: 'readonly',
};

module.exports = defineConfig([
  expo,
  {
    ignores: ['node_modules/**', 'dist/**', 'web-build/**', 'e2e-build/**', 'test-results/**', 'playwright-report/**'],
  },
  {
    files: ['__tests__/**/*.js', 'jest.setup.js'],
    languageOptions: { globals: globaisJest },
  },
]);
