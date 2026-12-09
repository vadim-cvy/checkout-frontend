import {GooglepayReadinessChecker} from './googlepay-readiness-checker.class';
import { IGooglepayApiRequestParamsBuilder } from "googlepay-api-request-params-builder-contract";
import { TGooglepayPaymentsClient } from "googlepay-payments-client-contract"

describe('GooglepayReadinessChecker', () => {
  describe('checkIsReadyToPay', () => {
    it.each([
      true,
      false,
    ])('returns %s as reported by the payments client', async (isReadyToPayTarget) => {
      const paymentsClientMock: TGooglepayPaymentsClient = {
        createButton: () => { throw new Error('Must never be called!') },
        loadPaymentData: () => { throw new Error('Must never be called!') },
        prefetchPaymentData: () => { throw new Error('Must never be called!') },
        isReadyToPay: () => Promise.resolve({ result: isReadyToPayTarget }),
      }

      const apiRequestParamsBuilderMock: IGooglepayApiRequestParamsBuilder = {
        buildParams: <T extends {}>(params: T) => ({
          ...params,
          apiVersion: 0,
          apiVersionMinor: 0,
          allowedPaymentMethods: [],
        })
      }

      const checker = new GooglepayReadinessChecker(
        paymentsClientMock,
        apiRequestParamsBuilderMock
      )

      const isReadyToPay = await checker.checkIsReadyToPay()

      expect(isReadyToPay).toBe(isReadyToPayTarget)
    })
  })
});
