// SPDX-FileCopyrightText: © opening_hours.js contributors
// SPDX-License-Identifier: CC0-1.0
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import js from '@eslint/js'
import jsdoc from 'eslint-plugin-jsdoc';
import html from '@html-eslint/eslint-plugin'
import markdown from '@eslint/markdown'
import stylistic from '@stylistic/eslint-plugin'
import tseslint from 'typescript-eslint'
import yml from 'eslint-plugin-yml'

export default defineConfig([
  globalIgnores(['build/*', 'site/js/*.bundle.js*', 'submodules/*', '**/yohours_model.js', 'src/holidays/generated-openholidays.mjs', 'src/holidays/nominatim_cache/**']),
  {
    files: ['**/*.yaml', '**/*.yml'],
    extends: [yml.configs.standard],
  },
  {
      files: ['**/*.html'],
      plugins: { html },
      extends: ['html/recommended'],
      language: 'html/html',
      rules: {
        'html/attrs-newline': 'off'
      },
  },
  {
    files: ['**/*.js', '**/*.mjs'],
    extends: [js.configs.recommended, jsdoc.configs['flat/recommended'],],
    plugins: { '@stylistic': stylistic },
    languageOptions: {
      ecmaVersion: 'latest',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      sourceType: 'module',
    },
    rules: {
      '@stylistic/quotes': [ 'error', 'single' ],
      '@stylistic/no-trailing-spaces': 'error',
      'prefer-const': 'error',
      'no-var': 'error',
      'jsdoc/require-jsdoc': ['warn', { publicOnly: true }],
      'jsdoc/convert-to-jsdoc-comments': ['error', { lineOrBlockStyle: 'block' }],
    },
  },
  {
    files: ['src/**/*.js', 'src/**/*.mjs', 'scripts/**/*.js', 'scripts/**/*.mjs'],
    extends: [tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        projectService: {
          defaultProject: 'jsconfig.json',
        },
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: { '@typescript-eslint': tseslint.plugin },
    rules: {
      '@typescript-eslint/only-throw-error': 'off',
      '@typescript-eslint/no-array-delete': 'off',
      '@typescript-eslint/no-base-to-string': 'off',
      '@typescript-eslint/no-deprecated': 'off',
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/restrict-plus-operands': 'off',
      '@typescript-eslint/restrict-template-expressions': 'off',
      '@typescript-eslint/unbound-method': 'off'
    },
  },
  { files: ['**/*.md'], plugins: { markdown }, language: 'markdown/gfm', extends: ['markdown/recommended'] },
  {
    files: ['**/*.ts'],
    extends: [tseslint.configs.recommended],
    rules: {
      '@typescript-eslint/array-type': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  },
])
