import { IGooglepayPaymentsClient } from "googlepay-payments-client-contract";

export type TGooglepayPaymentsClientCreationResult =
  | { isSuccess: true, paymentsClient: IGooglepayPaymentsClient }
  | { isSuccess: false, message: string };