import { WebScriptsLoaderSuccessMockImpl } from './web-scripts-loader-success-mock-impl.class';

describe('WebScriptsLoaderSuccessMockImpl', () => {
  describe('loadScript', () => {
    it('should succeed', async () => {
      const loader = new WebScriptsLoaderSuccessMockImpl();
      const isSuccess = await loader.loadScript()
      expect(isSuccess).toBe(true);
    });
  });
});
