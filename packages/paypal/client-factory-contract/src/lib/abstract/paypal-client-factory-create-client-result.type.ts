import type { Components, SdkInstance } from "@paypal/paypal-js/sdk-v6"

export type TPaypalClientFactoryCreateClientResult<C extends Components[]> =
  SdkInstance<C>