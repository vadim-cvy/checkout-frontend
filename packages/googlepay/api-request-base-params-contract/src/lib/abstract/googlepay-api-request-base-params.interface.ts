import api = google.payments.api;

export interface IGooglepayApiRequestBaseParams {
  apiVersion: number;
  apiVersionMinor: number;
  allowedPaymentMethods: api.IsReadyToPayPaymentMethodSpecification[];
}
