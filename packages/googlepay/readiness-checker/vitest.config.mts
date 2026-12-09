import {defineConfig} from 'vitest/config';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir:
    '../../../node_modules/.vite/packages/googlepay/readiness-checker',
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    name: 'googlepay-readiness-checker',
    watch: false,
    globals: true,
    environment: 'node',
    include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    reporters: ['default'],
    coverage: {
      reportsDirectory:
        '../../../coverage/packages/googlepay/readiness-checker',
      provider: 'v8' as const,
    },
  },
}));
