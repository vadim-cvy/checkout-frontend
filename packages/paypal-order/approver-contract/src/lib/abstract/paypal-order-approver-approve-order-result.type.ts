export type TPaypalOrderApproverApproveOrderResult =
  | { isSuccess: true }
  | { isSuccess: false, message: string }
