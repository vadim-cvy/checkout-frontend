import { TPaypalOrderApproverApproveOrderResult } from "./paypal-order-approver-approve-order-result.type";

export interface IPaypalOrderApprover {
  approveOrder(): Promise<TPaypalOrderApproverApproveOrderResult>
}
