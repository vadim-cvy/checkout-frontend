export type TGooglepayCoreScriptValidationResult = Promise<
  | { isValid: true }
  | { isValid: false, message: string }
>