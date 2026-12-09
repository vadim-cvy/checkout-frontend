import { IWebScriptsResolver } from 'web-scripts-resolver-contract'

export class WebScriptsResolverSuccessMock implements IWebScriptsResolver {
  public async resolveScript(): Promise<boolean> {
    return Promise.resolve(true);
  }
}