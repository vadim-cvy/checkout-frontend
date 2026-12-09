import {GooglepayPaymentsClientFactory} from './googlepay-payments-client-factory.class';
import {WebScriptsLoaderDynamic} from 'web-scripts-loader-dynamic';

describe('GooglepayReadinessChecker', () => {
  describe('makePaymentsClient', () => {
    it('should return a payments client instance when the script is loaded successfully', async () => {
      // @ts-expect-error private constructor is accessed intentionally
      const scriptsLoader = new WebScriptsLoaderDynamic();

      // @ts-expect-error private constructor is accessed intentionally
      const factory = new GooglepayPaymentsClientFactory(
        scriptsLoader,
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
