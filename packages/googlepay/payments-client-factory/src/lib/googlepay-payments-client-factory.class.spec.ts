import { IGooglepayPaymentsClientFactoryGetInstanceOptions } from './abstract/googlepay-payments-client-factory-get-instance-options.interface';
import {GooglepayPaymentsClientFactory} from './googlepay-payments-client-factory.class';
import {WebScriptsResolverDynamic} from 'web-scripts-resolver-dynamic';

describe('GooglepayReadinessChecker', () => {
  describe('makePaymentsClient', () => {
    it('should return a payments client instance when the script is loaded successfully', async () => {
      // @ts-expect-error private constructor is accessed intentionally
      const scriptsResolver = new WebScriptsResolverDynamic();

      const factoryOptions: IGooglepayPaymentsClientFactoryGetInstanceOptions = {
        scriptsResolver,
        window: jsdom.window,
      }

      // @ts-expect-error private constructor is accessed intentionally
      const factory = new GooglepayPaymentsClientFactory(factoryOptions);

      const result = await factory.makePaymentsClient({
        environment: 'TEST',
        paymentDataCallbacks: {
          onPaymentAuthorized: () => Promise.resolve()
        }
      });

      if (!result.isSuccess) {
        expect(result.isSuccess).toBe(true);
        return;
      }

      expect(result.paymentsClient).toBeDefined();
    });
  });
});
