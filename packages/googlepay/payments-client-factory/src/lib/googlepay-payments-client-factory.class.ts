import { GooglepayPaymentsClient } from "googlepay-payments-client"
import type { IGooglepayPaymentsClientOptions } from "googlepay-payments-client-options-contract"
import type {
  IGooglepayPaymentsClientFactory,
  TGooglepayPaymentsClientCreationResult,
} from "googlepay-payments-client-factory-contract"
import { IGooglepayPaymentsClientFactoryOptions } from "./abstract/googlepay-payments-client-factory-options.interface"

export class GooglepayPaymentsClientFactory implements IGooglepayPaymentsClientFactory {
  private readonly coreScriptValidator

  public constructor(options: IGooglepayPaymentsClientFactoryOptions) {
    this.coreScriptValidator = options.coreScriptValidator
  }

  public async createPaymentsClient(
    options: IGooglepayPaymentsClientOptions,
  ): Promise<TGooglepayPaymentsClientCreationResult> {
    const coreScriptValidationResult =
      await this.coreScriptValidator.validateCoreScript()

    if (!coreScriptValidationResult.isValid) {
      return {
        isSuccess: false,
        message: coreScriptValidationResult.message,
      }
    }

    const paymentsClient = new GooglepayPaymentsClient(options)

    return { isSuccess: true, paymentsClient };
  }
}