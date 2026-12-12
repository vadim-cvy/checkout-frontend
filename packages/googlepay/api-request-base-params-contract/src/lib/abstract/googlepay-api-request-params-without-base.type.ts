import { IGooglepayApiRequestBaseParams } from "./googlepay-api-request-base-params.interface";

export type OmitGooglepayApiRequestBaseParams<T> =
  Omit<T, keyof IGooglepayApiRequestBaseParams>