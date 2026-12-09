import { IWebScriptsLoader } from 'web-scripts-loader-contract'

export class WebScriptsLoaderSuccessMock implements IWebScriptsLoader {
  public async loadScript(): Promise<boolean> {
    return Promise.resolve(true);
  }
}