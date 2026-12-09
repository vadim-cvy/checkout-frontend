import {GooglepayApiRequestParamsBuilderDynamic} from './googlepay-api-request-params-builder-dynamic.class';

describe('GooglepayApiRequestParamsBuilderDynamic', () => {
  describe('build', () => {
    it('should use base params passed in constructor', () => {
      const params = {
        apiVersion: -1,
        apiVersionMinor: -1,
        allowedPaymentMethods: []
      }

      const builder = new GooglepayApiRequestParamsBuilderDynamic(params)

      const builtParams = builder.build({})

      expect(builtParams).toEqual(params)
    })
  });
});
