import type { TGooglepayPaymentsClient } from "googlepay-payments-client-contract";

export interface IGooglepayMakePaymentsClientResultSuccess {
  isSuccess: true;
  paymentsClient: TGooglepayPaymentsClient;
}