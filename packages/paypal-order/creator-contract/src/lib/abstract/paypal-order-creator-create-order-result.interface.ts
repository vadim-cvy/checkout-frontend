export type TPaypalOrderCreatorCreateOrderResult =
  | { isSuccess: true, orderId: string }
  | { isSuccess: false, message: string }
