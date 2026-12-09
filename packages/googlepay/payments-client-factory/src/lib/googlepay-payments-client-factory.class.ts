import { IGooglepayMakePaymentsClientOptions, IGooglepayPaymentsClientFactory, TGooglepayMakePaymentsClientResult } from "googlepay-payments-client-factory-contract";
import { TGooglepayPaymentsClient } from 'googlepay-payments-client-contract';
import { IGooglepayPaymentsClientFactoryGetInstanceOptions } from "./abstract/googlepay-payments-client-factory-get-instance-options.interface";

export class GooglepayPaymentsClientFactory implements IGooglepayPaymentsClientFactory {
  private static instance?: GooglepayPaymentsClientFactory

  public static getInstance(
    options: IGooglepayPaymentsClientFactoryGetInstanceOptions
  ): GooglepayPaymentsClientFactory {
    if (!this.instance) {
      this.instance = new this(options)
    }

    return this.instance
  }

  private readonly GOOGLEPAY_SCRIPT_SRC = 'https://pay.google.com/gp/p/js/pay.js';

  private paymentsClientPromise?: Promise<TGooglepayMakePaymentsClientResult>

  private readonly scriptsResolver

  private readonly window

  private constructor(
    {scriptsResolver, window}: IGooglepayPaymentsClientFactoryGetInstanceOptions
  ) {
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
    return this.scriptsResolver.resolveScript(this.GOOGLEPAY_SCRIPT_SRC);
  }

  private createPaymentsClientInstance(
    options: IGooglepayMakePaymentsClientOptions,
  ): TGooglepayPaymentsClient {
    return new this.window.google.payments.api.PaymentsClient(options);
  }
}