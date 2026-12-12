import type { PayPalV6Namespace } from "@paypal/paypal-js/sdk-v6";
import { PaypalSdkCoreScriptLoader } from './paypal-sdk-core-script-loader.class'

const { loadCoreSdkScriptMock } = vi.hoisted(() => ({
  loadCoreSdkScriptMock: vi.fn()
}))

vi.mock('@paypal/paypal-js/sdk-v6', () => ({
  loadCoreSdkScript: loadCoreSdkScriptMock,
}))

describe('PaypalSdkCoreScriptLoader', () => {
  describe('.loadSdkCoreScript', () => {
    it.each([
      {
        label: 'fails',
        originalLoaderResult: null,
        expectedIsSuccess: false,
      },
      {
        label: 'succeeds',
        originalLoaderResult: (class {}) as unknown as PayPalV6Namespace,
        expectedIsSuccess: true,
      },
    ])('$label when original loader $label', async ({
      originalLoaderResult,
      expectedIsSuccess,
    }) => {
      loadCoreSdkScriptMock.mockReturnValueOnce(
        Promise.resolve(originalLoaderResult)
      )

      const loader = new PaypalSdkCoreScriptLoader()

      const result = await loader.loadSdkCoreScript({ environment: 'sandbox' })

      expect(result.isSuccess).toBe(expectedIsSuccess)
    })
  })
});
