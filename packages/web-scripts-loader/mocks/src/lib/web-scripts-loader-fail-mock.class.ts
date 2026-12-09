import { IWebScriptsLoader } from 'web-scripts-loader-contract'

export class WebScriptsLoaderFailMock implements IWebScriptsLoader {
  public async loadScript(): Promise<boolean> {
    return Promise.resolve(false);
  }
}