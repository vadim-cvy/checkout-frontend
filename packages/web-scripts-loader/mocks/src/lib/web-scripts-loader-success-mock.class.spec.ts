import { WebScriptsLoaderSuccessMock } from './web-scripts-loader-success-mock.class';

describe('WebScriptsLoaderSuccessMock', () => {
  describe('loadScript', () => {
    it('should succeed', async () => {
      const loader = new WebScriptsLoaderSuccessMock();
      const isSuccess = await loader.loadScript()
      expect(isSuccess).toBe(true);
    });
  });
});
