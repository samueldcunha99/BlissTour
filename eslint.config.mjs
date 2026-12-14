import astro from 'eslint-plugin-astro';
import ts from 'typescript-eslint';
export default [
  { ignores: ['dist/**', '.astro/**', 'node_modules/**'] },
  ...astro.configs.recommended,
  { files: ['**/*.ts'], languageOptions: { parser: ts.parser } },
  {
    files: ['**/*.astro'],
    languageOptions: { parserOptions: { parser: ts.parser, extraFileExtensions: ['.astro'] } },
  },
];
