import { TGooglepayPaymentsClientCreationResult } from "./googlepay-payments-client-creation-result.type";
import { IGooglepayPaymentsClientOptions } from 'googlepay-payments-client-options-contract'

export interface IGooglepayPaymentsClientFactory {
  createPaymentsClient(
    options: IGooglepayPaymentsClientOptions,
  ): Promise<TGooglepayPaymentsClientCreationResult>;
}