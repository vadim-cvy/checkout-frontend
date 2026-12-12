import { TPaypalSdkCoreScriptLoaderLoadResult } from "./paypal-sdk-core-script-loader-load-result.type";
import { TPaypalSdkCoreScriptLoaderLoadOptions } from "./paypal-sdk-core-script-loader-load-options.type";

export interface IPaypalSdkCoreScriptLoader {
  loadSdkCoreScript(
    options: TPaypalSdkCoreScriptLoaderLoadOptions
  ): Promise<TPaypalSdkCoreScriptLoaderLoadResult>
}