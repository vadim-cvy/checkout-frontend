import { IWebScriptsLoader } from 'web-scripts-loader-contract'

export class WebScriptsLoaderDynamic implements IWebScriptsLoader {
  private static instance?: WebScriptsLoaderDynamic

  public static getInstance(): WebScriptsLoaderDynamic {
    if (!this.instance) {
      this.instance = new this()
    }

    return this.instance
  }

  private constructor() {}

  private readonly scriptPromises = new Map<string, Promise<boolean>>()

  public async loadScript(url: string): Promise<boolean> {
    let scriptPromise = this.scriptPromises.get(url)

    if (!scriptPromise) {
      scriptPromise = this.loadNewScript(url)
      this.scriptPromises.set(url, scriptPromise)
    }

    return scriptPromise
  }

  private loadNewScript(url: string): Promise<boolean> {
    return new Promise<boolean>((resolve) => {
      const script = document.createElement('script');
      script.src = url;
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.head.appendChild(script);
    });
  }
}