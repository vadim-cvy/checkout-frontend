import { IPaypalClientFactoryOptions } from './abstract/paypal-client-factory-options.interface';
import { PaypalClientFactory } from './paypal-client-factory.class'

describe('PaypalClientFactory', () => {
  describe('.createClient', () => {
    it('creates client using sdk', () => {
      const clientMock = {}

      const sdkMock = {
        createInstance: () => clientMock
      } as unknown as IPaypalClientFactoryOptions['sdk']

      const factory = new PaypalClientFactory({
        sdk: sdkMock,
      })

      const clientOptions = {
        clientId: '',
        components: [],
      }

      const client = factory.createClient(clientOptions)

      expect(client).toBe(clientMock)
    })
  })
});
