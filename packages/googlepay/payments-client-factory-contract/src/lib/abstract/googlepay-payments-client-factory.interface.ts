import type { IGooglepayMakePaymentsClientOptions } from "./googlepay-make-payments-client-options.interface";
import { TGooglepayMakePaymentsClientResult } from "./googlepay-make-payments-client-result.type";

export interface IGooglepayPaymentsClientFactory {
  makePaymentsClient(
    options: IGooglepayMakePaymentsClientOptions,
  ): Promise<TGooglepayMakePaymentsClientResult>;
}