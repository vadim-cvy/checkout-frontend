import { IGooglepayCoreScriptValidator } from 'googlepay-core-script-validator-contract'
import { GooglepayPaymentsClientFactory } from './googlepay-payments-client-factory.class'

const mockGooglepayCoreGlobalVars = () => {
  const PaymentsClient =
    (class {}) as unknown as typeof google.payments.api.PaymentsClient

  window.google = {
    payments: {
      api: {
        PaymentsClient,
      }
    }
  }
}

const createPaymentsClient = (
  coreScriptValidatorMock: IGooglepayCoreScriptValidator,
) => {
  const factory = new GooglepayPaymentsClientFactory({
    coreScriptValidator: coreScriptValidatorMock,
  })

  return factory.createPaymentsClient({
    originalOptions: {},
    apiRequestBaseParams: { apiVersion: 2, apiVersionMinor: 0 }
  })
}

describe('GooglepayPaymentsClientFactory', () => {
  describe('.createPaymentsClient', () => {
    it('returns an error when googlepay core script validation fails', async () => {
      const coreScriptValidatorMock: IGooglepayCoreScriptValidator = {
        validateCoreScript: () =>
          Promise.resolve({ isValid: false, message: '' })
      }

      const result = await createPaymentsClient(coreScriptValidatorMock)

      expect(result.isSuccess).toBe(false)
    })

    it('returns an success when googlepay core script validation succeeds', async () => {
      mockGooglepayCoreGlobalVars()

      const coreScriptValidatorMock: IGooglepayCoreScriptValidator = {
        validateCoreScript: () => Promise.resolve({ isValid: true })
      }

      const result = await createPaymentsClient(coreScriptValidatorMock)

      expect(result.isSuccess).toBe(true)
    })
  })
});
