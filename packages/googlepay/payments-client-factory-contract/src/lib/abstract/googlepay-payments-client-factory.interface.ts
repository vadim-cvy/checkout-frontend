import type { TGooglepayPaymentsClient } from "googlepay-payments-client-contract";

export interface IGooglepayPaymentsClientFactory {
  loadPaymentsClient(): Promise<TGooglepayPaymentsClient>;
}