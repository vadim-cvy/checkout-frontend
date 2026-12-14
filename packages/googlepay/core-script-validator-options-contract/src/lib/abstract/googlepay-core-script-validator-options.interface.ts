export interface IGooglepayCoreScriptValidatorOptions {
  maxWaitScriptLoadTimeMs: number

  /**
   * Sets custom window context. Useful for tests. Example: `jsdom.window`.
   */
  window?: (Window & typeof globalThis) | undefined
}