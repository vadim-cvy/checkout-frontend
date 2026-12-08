import { IWebScriptsLoader } from 'web-scripts-loader'

export class WebScriptsLoaderFailMockImpl implements IWebScriptsLoader {
  public async loadScript(): Promise<boolean> {
    return Promise.resolve(false);
  }
}