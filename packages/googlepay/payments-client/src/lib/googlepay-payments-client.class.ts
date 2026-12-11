/// <reference types="googlepay" />

import type {
  IGooglepayApiRequestBaseParams,
  OmitGooglepayApiRequestBaseParams,
} from 'googlepay-api-request-base-params-contract'
import type { IGooglepayPaymentsClient } from 'googlepay-payments-client-contract'
import { IGooglepayPaymentsClientOptions } from './abstract/googlepay-payments-client-options.interface'

export class GooglepayPaymentsClient implements IGooglepayPaymentsClient {
  private readonly originalClient

  private apiRequestBaseParams

  public constructor(options: IGooglepayPaymentsClientOptions) {
    this.originalClient = new google.payments.api.PaymentsClient(options.originalOptions)

    this.apiRequestBaseParams = options.apiRequestBaseParams
  }

  public createButton(options: google.payments.api.ButtonOptions): HTMLElement {
    return this.originalClient.createButton(options)
  }

  public isReadyToPay(
    params: OmitGooglepayApiRequestBaseParams<google.payments.api.IsReadyToPayRequest>
  ): Promise<google.payments.api.IsReadyToPayResponse> {
    return this.originalClient.isReadyToPay(this.buildRequestParams(params))
  }

  public loadPaymentData(
    params: OmitGooglepayApiRequestBaseParams<google.payments.api.PaymentDataRequest>
  ): Promise<google.payments.api.PaymentData> {
    return this.originalClient.loadPaymentData(this.buildRequestParams(params))
  }

  public prefetchPaymentData(
    params: OmitGooglepayApiRequestBaseParams<google.payments.api.PaymentDataRequest>
  ): void {
    return this.originalClient.prefetchPaymentData(this.buildRequestParams(params))
  }

  private buildRequestParams<T>(params: T): T & IGooglepayApiRequestBaseParams {
    return {
      ...params,
      ...this.apiRequestBaseParams,
    }
  }
}