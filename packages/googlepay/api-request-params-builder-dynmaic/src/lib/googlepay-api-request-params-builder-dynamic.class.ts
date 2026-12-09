import { IGooglepayApiRequestBaseParams } from 'googlepay-api-request-base-params-contract';
import { IGooglepayApiRequestParamsBuilder } from 'googlepay-api-request-params-builder-contract';

export class GooglepayApiRequestParamsBuilderDynamic implements IGooglepayApiRequestParamsBuilder {
  public constructor(
    private readonly baseParams: IGooglepayApiRequestBaseParams
  ) {}

  public buildParams<T extends {}>(params: T): T & IGooglepayApiRequestBaseParams {
    return { ...params, ...this.baseParams }
  }
}
