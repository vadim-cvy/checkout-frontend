import { TGooglepayCoreScriptValidationResult } from "./googlepay-core-script-validation-result.type";

export interface IGooglepayCoreScriptValidator {
  validateCoreScript(): TGooglepayCoreScriptValidationResult;
}