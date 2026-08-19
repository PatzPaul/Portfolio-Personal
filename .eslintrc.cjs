module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: [
    'dist',
    '.eslintrc.cjs',
    'tailwind.config.js',
    'postcss.config.js',
  ],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    // No PropTypes/TS in this codebase — components are small and
    // presentational, so runtime prop validation isn't worth the churn.
    'react/prop-types': 'off',
  },
  overrides: [
    {
      // react-three-fiber's intrinsic elements (mesh, primitive, lights...)
      // aren't DOM elements, so their props aren't real HTML attributes —
      // this rule doesn't know about them.
      files: ['src/components/canvas/**/*.jsx'],
      rules: { 'react/no-unknown-property': 'off' },
    },
  ],
}
