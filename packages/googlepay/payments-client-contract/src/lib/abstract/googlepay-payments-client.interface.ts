/// <reference types="googlepay" />

import { OmitGooglepayApiRequestBaseParams } from 'googlepay-api-request-base-params-contract'

/**
 * It is a copy of `google.payments.api.PaymentsClient` with simplified request params.
 */
export interface IGooglepayPaymentsClient {
  createButton(options: google.payments.api.ButtonOptions): HTMLElement;

  isReadyToPay(
    request: OmitGooglepayApiRequestBaseParams<google.payments.api.IsReadyToPayRequest>,
  ): Promise<google.payments.api.IsReadyToPayResponse>;

  loadPaymentData(
    request: OmitGooglepayApiRequestBaseParams<google.payments.api.PaymentDataRequest>,
  ): Promise<google.payments.api.PaymentData>;

  prefetchPaymentData(
    request: OmitGooglepayApiRequestBaseParams<google.payments.api.PaymentDataRequest>,
  ): void;
}