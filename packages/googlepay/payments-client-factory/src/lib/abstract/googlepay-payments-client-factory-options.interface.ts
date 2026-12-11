import { IGooglepayCoreScriptValidator } from "googlepay-core-script-validator-contract"

export interface IGooglepayPaymentsClientFactoryOptions {
  coreScriptValidator: IGooglepayCoreScriptValidator
}