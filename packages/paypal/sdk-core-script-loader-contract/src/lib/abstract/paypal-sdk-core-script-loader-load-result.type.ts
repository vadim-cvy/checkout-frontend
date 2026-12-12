import type { PayPalV6Namespace } from "@paypal/paypal-js/sdk-v6";

export type TPaypalSdkCoreScriptLoaderLoadResult =
  | { isSuccess: true, sdk: PayPalV6Namespace }
  | { isSuccess: false, message: string }