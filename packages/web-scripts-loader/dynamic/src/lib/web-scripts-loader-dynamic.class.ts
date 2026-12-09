import { IWebScriptsLoader } from 'web-scripts-loader-contract'

export class WebScriptsLoaderDynamic implements IWebScriptsLoader {
  public async loadScript(url: string): Promise<boolean> {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = url;
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.head.appendChild(script);
    });
  }
}