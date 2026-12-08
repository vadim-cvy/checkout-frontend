import googlepay = google.payments.api;

export interface IGooglepayMakePaymentsClientOptions {
  environment: googlepay.Environment;
  paymentDataCallbacks: {
    onPaymentAuthorized: googlepay.PaymentAuthorizedHandler;
  }
}