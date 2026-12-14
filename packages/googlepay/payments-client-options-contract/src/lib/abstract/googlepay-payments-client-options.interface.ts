/// <reference types="googlepay" />

import { IGooglepayApiRequestBaseParams } from "googlepay-api-request-base-params-contract";

export interface IGooglepayPaymentsClientOptions {
  originalOptions: google.payments.api.PaymentOptions;
  apiRequestBaseParams: IGooglepayApiRequestBaseParams,
}