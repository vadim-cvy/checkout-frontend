import { IGooglepayMakePaymentsClientOptions, IGooglepayPaymentsClientFactory, TGooglepayMakePaymentsClientResult } from "googlepay-payments-client-factory-contract";
import { TGooglepayPaymentsClient } from 'googlepay-payments-client-contract';
import { IGooglepayPaymentsClientFactoryOptions } from "./abstract/googlepay-payments-client-factory-options.interface";

export class GooglepayPaymentsClientFactory implements IGooglepayPaymentsClientFactory {
  private static instance?: GooglepayPaymentsClientFactory

  public static getInstance(
    options: IGooglepayPaymentsClientFactoryOptions
  ): GooglepayPaymentsClientFactory {
    if (!this.instance) {
      this.instance = new this(options)
    }

    return this.instance
  }

  private paymentsClientPromise?: Promise<TGooglepayMakePaymentsClientResult>

  private readonly config

  private readonly scriptsResolver

  private readonly window

  private constructor(
    {scriptsResolver, window, config}: IGooglepayPaymentsClientFactoryOptions
  ) {
    this.config = config
    this.scriptsResolver = scriptsResolver
    this.window = window
  }

  public async makePaymentsClient(
    options: IGooglepayMakePaymentsClientOptions,
  ): Promise<TGooglepayMakePaymentsClientResult> {
    if (!this.paymentsClientPromise) {
      this.paymentsClientPromise = this.loadPaymentsClient(options)
    }
    return this.paymentsClientPromise;
  }

  private async loadPaymentsClient(
    options: IGooglepayMakePaymentsClientOptions,
  ): Promise<TGooglepayMakePaymentsClientResult> {
    if (!(await this.loadGooglepayScript())) {
      return { isSuccess: false, message: 'Failed to load Google Pay script' };
    }

    const paymentsClient = this.createPaymentsClientInstance(options);

    return { isSuccess: true, paymentsClient };
  }

  private loadGooglepayScript(): Promise<boolean> {
    return this.scriptsResolver.resolveScript(this.config.googlepayScriptSrc);
  }

  private createPaymentsClientInstance(
    options: IGooglepayMakePaymentsClientOptions,
  ): TGooglepayPaymentsClient {
    return new this.window.google.payments.api.PaymentsClient(options);
  }
}