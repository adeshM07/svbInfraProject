import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'dist-server']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [tseslint.configs.recommended, reactHooks.configs['recommended-latest'], reactRefresh.configs.vite],
    languageOptions: { globals: globals.browser },
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  // layers: imports only go downwards, and one feature never reaches into another
  {
    files: ['src/components/ui/**'],
    rules: { 'no-restricted-imports': ['error', { patterns: ['**/content/**', '**/config/**', '**/features/**', '**/routes/**'] }] },
  },
  {
    files: ['src/components/layout/**'],
    rules: { 'no-restricted-imports': ['error', { patterns: ['**/features/**', '**/routes/**'] }] },
  },
  {
    files: ['src/features/**'],
    rules: { 'no-restricted-imports': ['error', { patterns: ['**/routes/**', '../about/**', '../contact/**', '../fleet/**', '../home/**', '../hse/**', '../portfolio/**', '../services/**'] }] },
  },
  {
    files: ['**/*.{js,jsx,mjs}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    plugins: { react },
    languageOptions: {
      ecmaVersion: 'latest',
      globals: { ...globals.browser, ...globals.node },
      parserOptions: {
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    settings: { react: { version: 'detect' } },
    rules: {
      'react/jsx-uses-vars': 'error',
      'react/jsx-uses-react': 'error',
      'react/jsx-no-undef': 'error',
      'react/no-unknown-property': 'error',
    },
  },
])
