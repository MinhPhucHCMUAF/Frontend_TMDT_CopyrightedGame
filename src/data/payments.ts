import type { PaymentMethodId } from "../types/index.ts";

export const paymentMethods: {
  id: PaymentMethodId;
  label: string;
  description: string;
}[] = [
  { id: "momo", label: "Ví MoMo", description: "Quét mã QR bằng ứng dụng MoMo" },
  { id: "zalopay", label: "ZaloPay", description: "Thanh toán qua ví ZaloPay" },
  { id: "vnpay", label: "VNPay QR", description: "Quét mã VNPay bằng app ngân hàng" },
  { id: "visa", label: "Thẻ Visa / Mastercard", description: "Thẻ tín dụng, thẻ ghi nợ quốc tế" },
];

export const paymentLabel = (id: PaymentMethodId) =>
  paymentMethods.find((m) => m.id === id)?.label ?? id;
