export type TPaypalOrderCapturerCaptureOrderResult =
  | { isSuccess: true }
  | { isSuccess: false, message: string }
