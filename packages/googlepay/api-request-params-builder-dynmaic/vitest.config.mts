import {defineConfig} from 'vitest/config';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir:
    '../../../node_modules/.vite/packages/googlepay/api-request-params-builder-dynamic',
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    name: 'googlepay-api-request-params-builder-dynamic',
    watch: false,
    globals: true,
    environment: 'node',
    include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    reporters: ['default'],
    coverage: {
      reportsDirectory:
        '../../../coverage/packages/googlepay/api-request-params-builder-dynamic',
      provider: 'v8' as const,
    },
  },
}));
