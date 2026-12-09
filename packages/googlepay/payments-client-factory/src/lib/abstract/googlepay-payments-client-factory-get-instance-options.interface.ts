import { IWebScriptsLoader } from "web-scripts-loader-contract";

export interface IGooglepayPaymentsClientFactoryGetInstanceOptions {
  scriptsLoader: IWebScriptsLoader

  /**
   * `Window` object containing dynamic global vars.
   * Ex: `window`, `jsdom.window`.
   * Default: `window`.
   */
  window: Window & typeof globalThis
}