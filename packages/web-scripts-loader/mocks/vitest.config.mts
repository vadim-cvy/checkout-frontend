import {defineConfig} from 'vitest/config';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../../node_modules/.vite/packages/web-scripts-loader-mocks',
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    name: 'web-scripts-loader-mocks',
    watch: false,
    globals: true,
    environment: 'node',
    include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    reporters: ['default'],
    coverage: {
      reportsDirectory: '../../../coverage/packages/web-scripts-loader-mocks',
      provider: 'v8' as const,
    },
  },
}));
