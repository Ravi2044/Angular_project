export interface PaymentRequestDto {
  userId: number;
  paymentMode: string;
  paymentStatus: string;
  paymentDate: string;
}
export interface PaymentOrderRes {
  newOrderId: number | null;
  paymentId: number;
  totalAmount: number;
}
