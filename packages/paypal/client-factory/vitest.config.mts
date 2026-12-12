import {defineConfig} from 'vitest/config';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../../node_modules/.vite/packages/paypal/client-factory',
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    name: 'paypal-client-factory',
    watch: false,
    globals: true,
    environment: 'node',
    include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    reporters: ['default'],
    coverage: {
      reportsDirectory: '../../../coverage/packages/paypal/client-factory',
      provider: 'v8' as const,
    },
  },
}));
