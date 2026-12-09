export interface IGooglepayReadinessChecker {
  checkIsReadyToPay(): Promise<boolean>
}