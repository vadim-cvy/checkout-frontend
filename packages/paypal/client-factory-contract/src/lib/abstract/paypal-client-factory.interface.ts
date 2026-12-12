import type { Components } from "@paypal/paypal-js/sdk-v6"
import type { IPaypalClientFactoryCreateClientOptions } from "./paypal-client-factory-create-client-options.interface"
import type { TPaypalClientFactoryCreateClientResult } from "./paypal-client-factory-create-client-result.type"

export interface IPaypalClientFactory {
  createClient<C extends Components[]>(
    options: IPaypalClientFactoryCreateClientOptions<C>
  ): Promise<TPaypalClientFactoryCreateClientResult<C>>
}
