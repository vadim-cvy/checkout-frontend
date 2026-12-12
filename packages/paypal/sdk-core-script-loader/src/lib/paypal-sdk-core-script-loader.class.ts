import { loadCoreSdkScript } from '@paypal/paypal-js/sdk-v6'
import type { IPaypalSdkCoreScriptLoader, TPaypalSdkCoreScriptLoaderLoadOptions, TPaypalSdkCoreScriptLoaderLoadResult } from 'paypal-sdk-core-script-loader-contract'

export class PaypalSdkCoreScriptLoader implements IPaypalSdkCoreScriptLoader {
  public async loadSdkCoreScript(
    options: TPaypalSdkCoreScriptLoaderLoadOptions
  ): Promise<TPaypalSdkCoreScriptLoaderLoadResult> {
    const sdk = await loadCoreSdkScript(options)

    if (!sdk) {
      return {
        isSuccess: false,
        message: 'Unable to load Paypal SDK core script!',
      }
    }

    return { isSuccess: true, sdk }
  }
}
