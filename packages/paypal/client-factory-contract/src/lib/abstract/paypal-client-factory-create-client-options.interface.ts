import type { Components } from "@paypal/paypal-js/sdk-v6"

export interface IPaypalClientFactoryCreateClientOptions<
  C extends Components[]
> {
  components: C
  clientId: string
}
