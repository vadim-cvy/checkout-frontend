import { TPaypalOrderCapturerCaptureOrderResult } from "./paypal-order-capturer-capture-order-result.type";

export interface IPaypalOrderCapturer {
  captureOrder(): Promise<TPaypalOrderCapturerCaptureOrderResult>
}
