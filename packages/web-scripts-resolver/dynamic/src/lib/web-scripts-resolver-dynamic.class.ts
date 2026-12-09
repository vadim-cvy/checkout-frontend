import { IWebScriptsResolver } from 'web-scripts-resolver-contract'

export class WebScriptsResolverDynamic implements IWebScriptsResolver {
  private static instance?: WebScriptsResolverDynamic

  public static getInstance(): WebScriptsResolverDynamic {
    if (!this.instance) {
      this.instance = new this()
    }

    return this.instance
  }

  private constructor() {}

  private readonly scriptPromises = new Map<string, Promise<boolean>>()

  public async resolveScript(src: string): Promise<boolean> {
    let scriptPromise = this.scriptPromises.get(src)

    if (!scriptPromise) {
      scriptPromise = this.loadScript(src)
      this.scriptPromises.set(src, scriptPromise)
    }

    return scriptPromise
  }

  private loadScript(src: string): Promise<boolean> {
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