import {GooglepayPaymentsClientFactoryConfig} from './googlepay-payments-client-factory-config.class';

const createConfig = (): GooglepayPaymentsClientFactoryConfig =>
  // @ts-expect-error private constructor is accessed intentionally
  new GooglepayPaymentsClientFactoryConfig()

describe('googlepayPaymentsClientFactoryConfig', () => {
  describe('googlepayScriptSrc', () => {
    it('should be a valid googlepay script', async () => {
      const config = createConfig()

      const isSuccessfullyLoaded = await new Promise<boolean>((resolve) => {
        const script = document.createElement('script');
        script.src = config.googlepayScriptSrc;
        script.async = true;
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.head.appendChild(script);
      })

      expect(isSuccessfullyLoaded).toBe(true)
      expect(jsdom.window.google).toBeDefined()
      expect(jsdom.window.google.payments).toBeDefined()
      expect(jsdom.window.google.payments.api).toBeDefined()
      expect(jsdom.window.google.payments.api.PaymentsClient).toBeDefined()
    });
  })
});
