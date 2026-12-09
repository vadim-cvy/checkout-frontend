import { IGooglepayMakePaymentsClientOptions, IGooglepayPaymentsClientFactory, TGooglepayMakePaymentsClientResult } from "googlepay-payments-client-factory-contract";
import { IWebScriptsLoader } from "web-scripts-loader-contract";
import { TGooglepayPaymentsClient } from 'googlepay-payments-client-contract';

export class GooglepayPaymentsClientFactory implements IGooglepayPaymentsClientFactory {
  private readonly GOOGLEPAY_SCRIPT_URL = 'https://pay.google.com/gp/p/js/pay.js';

  private paymentsClientPromise: Promise<TGooglepayMakePaymentsClientResult> | null = null;

  /**
   * @param scriptsLoader Scripts loader to be used to load google pay script.
   * @param window `Window` object containing dynamic global vars (you need this in test environment only). Ex: `window`, `jsdom.window`. Default: `window`.
   */
  public constructor(
    private readonly scriptsLoader: IWebScriptsLoader,
    private readonly window: Window & typeof globalThis = window,
  ) {}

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
    return this.scriptsLoader.loadScript(this.GOOGLEPAY_SCRIPT_URL);
  }

  private createPaymentsClientInstance(
    options: IGooglepayMakePaymentsClientOptions,
  ): TGooglepayPaymentsClient {
    return new this.window.google.payments.api.PaymentsClient(options);
  }
}