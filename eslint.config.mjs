// @ts-check
import eslint from '@eslint/js';
import playwright from 'eslint-plugin-playwright';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  globalIgnores(['eslint.config.mjs', 'playwright-report/', 'test-results/']),
  eslint.configs.recommended,
  tseslint.configs.recommended,
  playwright.configs['flat/recommended'],
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/await-thenable': 'error',
      'playwright/no-skipped-test': 'warn',
      'playwright/valid-title': 'error',
      'playwright/no-nested-step': 'off',
    },
    settings: {
      playwright: {
        globalAliases: {
          test: ['loggedInTest'],
        },
      },
    },
  },
);
