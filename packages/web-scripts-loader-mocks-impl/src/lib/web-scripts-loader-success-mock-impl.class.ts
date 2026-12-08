import { IWebScriptsLoader } from 'web-scripts-loader'

export class WebScriptsLoaderSuccessMockImpl implements IWebScriptsLoader {
  public async loadScript(): Promise<boolean> {
    return Promise.resolve(true);
  }
}