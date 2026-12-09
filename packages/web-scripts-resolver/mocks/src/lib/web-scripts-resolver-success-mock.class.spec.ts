import { WebScriptsResolverSuccessMock } from './web-scripts-resolver-success-mock.class';

describe('WebScriptsResolverSuccessMock', () => {
  describe('resolveScript', () => {
    it('should succeed', async () => {
      const resolver = new WebScriptsResolverSuccessMock();
      const isSuccess = await resolver.resolveScript()
      expect(isSuccess).toBe(true);
    });
  });
});
