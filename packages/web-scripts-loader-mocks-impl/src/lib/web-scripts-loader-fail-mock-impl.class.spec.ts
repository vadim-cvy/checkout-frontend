import { WebScriptsLoaderFailMockImpl } from './web-scripts-loader-fail-mock-impl.class';

describe('WebScriptsLoaderFailMockImpl', () => {
  describe('loadScript', () => {
    it('should fail', async () => {
      const loader = new WebScriptsLoaderFailMockImpl();
      const isSuccess = await loader.loadScript()
      expect(isSuccess).toBe(false);
    });
  });
});
