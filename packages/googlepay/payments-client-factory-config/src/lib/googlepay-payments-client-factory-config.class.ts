import { IGooglepayPaymentsClientFactoryConfig } from 'googlepay-payments-client-factory-config-contract'

export class GooglepayPaymentsClientFactoryConfig implements IGooglepayPaymentsClientFactoryConfig {
  private static instance?: GooglepayPaymentsClientFactoryConfig

  public static getInstance(): GooglepayPaymentsClientFactoryConfig {
    if (!this.instance) {
      this.instance = new this()
    }
    return this.instance
  }

  public readonly googlepayScriptSrc = 'https://pay.google.com/gp/p/js/pay.js'

  private constructor() {}
}
