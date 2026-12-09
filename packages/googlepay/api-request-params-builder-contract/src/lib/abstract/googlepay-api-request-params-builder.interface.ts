import { IGooglepayApiRequestBaseParams } from "googlepay-api-request-base-params-contract";

export interface IGooglepayApiRequestParamsBuilder {
  buildParams<T extends {}>(params: T): T & IGooglepayApiRequestBaseParams
}
