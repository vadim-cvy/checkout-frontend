import { IGooglepayPaymentsClientFactoryConfig } from 'googlepay-payments-client-factory-config-contract';
import {GooglepayPaymentsClientFactory} from './googlepay-payments-client-factory.class';
import { IWebScriptsResolver } from 'web-scripts-resolver-contract';
import { IGooglepayPaymentsClientFactoryOptions } from './abstract/googlepay-payments-client-factory-options.interface';
import { IGooglepayMakePaymentsClientOptions } from 'googlepay-payments-client-factory-contract';

const configMock: IGooglepayPaymentsClientFactoryConfig = {
  googlepayScriptSrc: '/googlepay-payments-client-factory-test.js'
}

const scriptsSuccessResolverMock: IWebScriptsResolver = {
  resolveScript: () => Promise.resolve(true)
}

const scriptsFailResolverMock: IWebScriptsResolver = {
  resolveScript: () => Promise.resolve(false)
}

const paymentsClientOptionsMock: IGooglepayMakePaymentsClientOptions = {
  environment: 'TEST',
  paymentDataCallbacks: {
    onPaymentAuthorized: () => Promise.reject()
  }
}

const createFactory = (scriptsResolverMock: IWebScriptsResolver): GooglepayPaymentsClientFactory => {
  const options: IGooglepayPaymentsClientFactoryOptions = {
    config: configMock,
    scriptsResolver: scriptsResolverMock,
    window: jsdom.window,
  }

  // @ts-expect-error private constructor is accessed intentionally
  return new GooglepayPaymentsClientFactory(options);
}

const patchWindowWithGooglepayGlobalVar = () => jsdom.window.google = {
  payments: {
    api: {
      PaymentsClient: class {}
    }
  }
}

const removeGooglepayGlobalVarFromWindow = () => delete jsdom.window.google

describe('GooglepayPaymentsClientFactory', () => {
  describe('makePaymentsClient', () => {
    beforeEach(() => patchWindowWithGooglepayGlobalVar());
    afterEach(() => removeGooglepayGlobalVarFromWindow());

    it('should load script specified in config', async () => {
      const scriptsResolver = {
        ...scriptsSuccessResolverMock,
        resolveScript: vi.fn(scriptsSuccessResolverMock.resolveScript),
      }

      const factory = createFactory(scriptsResolver)
      await factory.makePaymentsClient(paymentsClientOptionsMock);

      expect(scriptsResolver.resolveScript).toHaveBeenCalledWith(configMock.googlepayScriptSrc);
    })

    it('should return success when the googlepay script is loaded', async () => {
      const factory = createFactory(scriptsSuccessResolverMock)
      const result = await factory.makePaymentsClient(paymentsClientOptionsMock);
      expect(result.isSuccess).toBe(true);
    });

    it('should return error when the googlepay script is failed to load', async () => {
      const factory = createFactory(scriptsFailResolverMock)
      const result = await factory.makePaymentsClient(paymentsClientOptionsMock);
      expect(result.isSuccess).toBe(false);
    });
  });
});
