import { IPaypalOrderCreatorCreateOrderResult } from "./paypal-order-creator-create-order-result.interface";

export interface IPaypalOrderCreator {
  createOrder(): Promise<IPaypalOrderCreatorCreateOrderResult>
}
