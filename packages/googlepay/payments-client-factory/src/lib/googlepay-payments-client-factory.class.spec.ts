import {GooglepayPaymentsClientFactory} from './googlepay-payments-client-factory.class';
import {WebScriptsResolverDynamic} from 'web-scripts-resolver-dynamic';

describe('GooglepayReadinessChecker', () => {
  describe('makePaymentsClient', () => {
    it('should return a payments client instance when the script is loaded successfully', async () => {
      // @ts-expect-error private constructor is accessed intentionally
      const scriptsResolver = new WebScriptsResolverDynamic();

      // @ts-expect-error private constructor is accessed intentionally
      const factory = new GooglepayPaymentsClientFactory(
        scriptsResolver,
        jsdom.window,
      );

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
