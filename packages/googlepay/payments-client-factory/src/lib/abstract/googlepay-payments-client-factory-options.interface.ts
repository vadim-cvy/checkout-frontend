import { IWebScriptsResolver } from "web-scripts-resolver-contract";
import { IGooglepayPaymentsClientFactoryConfig } from 'googlepay-payments-client-factory-config-contract'

export interface IGooglepayPaymentsClientFactoryOptions {
  config: IGooglepayPaymentsClientFactoryConfig
  scriptsResolver: IWebScriptsResolver

  /**
   * `Window` object containing dynamic global vars.
   * Ex: `window`, `jsdom.window`.
   * Default: `window`.
   */
  window: Window & typeof globalThis
}