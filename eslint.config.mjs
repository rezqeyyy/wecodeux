import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import { defineConfig, globalIgnores } from 'eslint/config';

/** Keeps the layers apart: domain knows nothing about React, Next.js or the database. */
const domainStaysPure = {
  files: ['src/domain/**'],
  rules: {
    'no-restricted-imports': [
      'error',
      { patterns: ['react', 'next/*', '@/server/*', '@/features/*', '@/components/*', '@supabase/*'] },
    ],
  },
};

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  domainStaysPure,
  globalIgnores(['.next/**', 'next-env.d.ts']),
]);
