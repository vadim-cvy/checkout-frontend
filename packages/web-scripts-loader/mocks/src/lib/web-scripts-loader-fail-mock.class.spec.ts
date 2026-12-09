import { WebScriptsLoaderFailMock } from './web-scripts-loader-fail-mock.class';

describe('WebScriptsLoaderFailMock', () => {
  describe('loadScript', () => {
    it('should fail', async () => {
      const loader = new WebScriptsLoaderFailMock();
      const isSuccess = await loader.loadScript()
      expect(isSuccess).toBe(false);
    });
  });
});
