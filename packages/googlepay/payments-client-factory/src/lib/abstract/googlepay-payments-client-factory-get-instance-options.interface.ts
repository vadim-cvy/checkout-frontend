import { IWebScriptsResolver } from "web-scripts-resolver-contract";

export interface IGooglepayPaymentsClientFactoryGetInstanceOptions {
  scriptsResolver: IWebScriptsResolver

  /**
   * `Window` object containing dynamic global vars.
   * Ex: `window`, `jsdom.window`.
   * Default: `window`.
   */
  window: Window & typeof globalThis
}