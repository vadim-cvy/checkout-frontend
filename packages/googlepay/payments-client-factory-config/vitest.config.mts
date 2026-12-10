import {defineConfig} from 'vitest/config';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir:
    '../../../node_modules/.vite/packages/googlepay/payments-client-factory-config',
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    name: 'googlepay-payments-client-factory-config',
    watch: false,
    globals: true,
    environment: 'jsdom',
    environmentOptions: {
      jsdom: {
        resources: 'usable',
      } as const,
    },
    include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    reporters: ['default'],
    coverage: {
      reportsDirectory:
        '../../../coverage/packages/googlepay/payments-client-factory-config',
      provider: 'v8' as const,
    },
  },
}));
