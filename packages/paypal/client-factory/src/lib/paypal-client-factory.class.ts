import type { Components } from '@paypal/paypal-js/sdk-v6'
import type {
  IPaypalClientFactory,
  IPaypalClientFactoryCreateClientOptions,
  TPaypalClientFactoryCreateClientResult,
} from 'paypal-client-factory-contract'
import { IPaypalClientFactoryOptions } from './abstract/paypal-client-factory-options.interface'

export class PaypalClientFactory implements IPaypalClientFactory {
  private readonly sdk

  public constructor(options: IPaypalClientFactoryOptions) {
    this.sdk = options.sdk
  }

  public createClient<C extends Components[]>(
    options: IPaypalClientFactoryCreateClientOptions<C>,
  ): Promise<TPaypalClientFactoryCreateClientResult<C>> {
    const { clientId, components } = options

    return this.sdk.createInstance({
      clientId,
      components,
      pageType: 'checkout',
    })
  }
}
