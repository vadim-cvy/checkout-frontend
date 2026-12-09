import { WebScriptsResolverFailMock } from './web-scripts-resolver-fail-mock.class';

describe('WebScriptsResolverFailMock', () => {
  describe('resolveScript', () => {
    it('should fail', async () => {
      const resolver = new WebScriptsResolverFailMock();
      const isSuccess = await resolver.resolveScript()
      expect(isSuccess).toBe(false);
    });
  });
});
