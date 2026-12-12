import type {
  IGooglepayCoreScriptValidator,
  TGooglepayCoreScriptValidationResult,
} from 'googlepay-core-script-validator-contract'
import { IGooglepayCoreScriptValidatorOptions } from './abstract/googlepay-core-script-validator-options.interface'

export class GooglepayCoreScriptValidator implements IGooglepayCoreScriptValidator {
  private readonly errorMessages = {
    missingScript: 'Googlepay core <script> tag is missing!',
    missingGlobalVars:
      'Can\'t detect googlepay core global vars, despite that googlepay core <script> is in place.'
      + 'Ensure you didn\'t forget to wait until <script> emits "load"/"error" event using this validator.'
  } as const

  private readonly expectedSrc = 'https://pay.google.com/gp/p/js/pay.js'

  private readonly window

  private readonly maxWaitScriptLoadTimeMs

  public constructor(options: IGooglepayCoreScriptValidatorOptions) {
    this.maxWaitScriptLoadTimeMs = options.maxWaitScriptLoadTimeMs
    this.window = options.window || window
  }

  public async validateCoreScript(): TGooglepayCoreScriptValidationResult {
    const scriptEl = this.findScriptEl()

    if (!scriptEl) {
      return { isValid: false, message: this.errorMessages.missingScript }
    }

    if (this.checkGooglepayCoreGlobalVarsExist()) {
      return { isValid: true }
    }

    await this.waitScriptLoadingComplete(scriptEl)

    if (!this.checkGooglepayCoreGlobalVarsExist()) {
      return { isValid: false, message: this.errorMessages.missingGlobalVars }
    }

    return { isValid: true }
  }

  private findScriptEl(): HTMLScriptElement|null {
    return document.querySelector<HTMLScriptElement>(
      `script[src="${this.expectedSrc}"]`
    )
  }

  private checkGooglepayCoreGlobalVarsExist(): boolean {
    return !!(this.window.google?.payments?.api?.PaymentsClient)
  }

  private waitScriptLoadingComplete(
    scriptEl: HTMLScriptElement,
  ): Promise<boolean> {
    const loadCompletePromise = new Promise<boolean>(resolve => {
      scriptEl.addEventListener('load', () => resolve(true))
      scriptEl.addEventListener('error', () => resolve(false))
    })

    const timeoutPromise = new Promise<false>(resolve => {
      setTimeout(
        () => resolve(false),
        this.maxWaitScriptLoadTimeMs,
      )
    })

    return Promise.any([loadCompletePromise, timeoutPromise])
  }
}