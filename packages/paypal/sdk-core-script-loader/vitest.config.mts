import {defineConfig} from 'vitest/config';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir:
    '../../../node_modules/.vite/packages/paypal/sdk-core-script-loader',
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    name: 'paypal-sdk-core-script-loader',
    watch: false,
    globals: true,
    environment: 'node',
    include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    reporters: ['default'],
    coverage: {
      reportsDirectory:
        '../../../coverage/packages/paypal/sdk-core-script-loader',
      provider: 'v8' as const,
    },
  },
}));
