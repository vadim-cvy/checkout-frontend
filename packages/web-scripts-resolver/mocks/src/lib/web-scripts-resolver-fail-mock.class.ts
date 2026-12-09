import { IWebScriptsResolver } from 'web-scripts-resolver-contract'

export class WebScriptsResolverFailMock implements IWebScriptsResolver {
  public async resolveScript(): Promise<boolean> {
    return Promise.resolve(false);
  }
}