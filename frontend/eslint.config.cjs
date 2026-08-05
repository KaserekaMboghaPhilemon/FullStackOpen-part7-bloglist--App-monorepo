const { FlatCompat } = require('@eslint/eslintrc');
const reactPlugin = require('eslint-plugin-react');

const compat = new FlatCompat({ baseDirectory: __dirname });

module.exports = [
  ...compat.extends(
    'eslint:recommended',
    'plugin:react/recommended',
    'prettier'
  ),
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      ecmaFeatures: {
        jsx: true,
      },
      env: {
        browser: true,
        es2024: true,
        node: true,
      },
    },
    plugins: {
      react: reactPlugin,
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {},
  },
];
