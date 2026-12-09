import { IGooglepayReadinessChecker } from "googlepay-readiness-checker-contract";
import { IGooglepayApiRequestParamsBuilder } from "googlepay-api-request-params-builder-contract";
import { TGooglepayPaymentsClient } from "googlepay-payments-client-contract"

export class GooglepayReadinessChecker implements IGooglepayReadinessChecker {
  public constructor(
    private readonly paymentsClient: TGooglepayPaymentsClient,
    private readonly apiRequestParamsBuilder: IGooglepayApiRequestParamsBuilder,
  ) {}

  public async checkIsReadyToPay(): Promise<boolean> {
    const response = await this.sendIsReadyToPayRequest()
    return response.result
  }

  private sendIsReadyToPayRequest() {
    const params = this.apiRequestParamsBuilder.buildParams({})
    return this.paymentsClient.isReadyToPay(params)
  }
}