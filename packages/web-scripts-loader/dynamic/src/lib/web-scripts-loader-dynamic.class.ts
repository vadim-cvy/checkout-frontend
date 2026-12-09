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

  public async loadScript(src: string): Promise<boolean> {
    let scriptPromise = this.scriptPromises.get(src)

    if (!scriptPromise) {
      scriptPromise = this.loadNewScript(src)
      this.scriptPromises.set(src, scriptPromise)
    }

    return scriptPromise
  }

  private loadNewScript(src: string): Promise<boolean> {
    return new Promise<boolean>((resolve) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.head.appendChild(script);
    });
  }
}