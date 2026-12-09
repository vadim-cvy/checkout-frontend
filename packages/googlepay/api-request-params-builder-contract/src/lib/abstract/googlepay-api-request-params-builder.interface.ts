import { IGooglepayApiRequestBaseParams } from "googlepay-api-request-base-params-contract";

export interface IGooglepayApiRequestParamsBuilder {
  build<T extends {}>(params: T): T & IGooglepayApiRequestBaseParams
}
