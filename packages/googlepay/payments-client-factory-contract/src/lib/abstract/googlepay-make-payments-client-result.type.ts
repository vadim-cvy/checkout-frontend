import { IGooglepayMakePaymentsClientResultError } from "./googlepay-make-payments-client-result-error.interface";
import { IGooglepayMakePaymentsClientResultSuccess } from "./googlepay-make-payments-client-result-success.interface";

export type TGooglepayMakePaymentsClientResult =
  | IGooglepayMakePaymentsClientResultSuccess
  | IGooglepayMakePaymentsClientResultError;