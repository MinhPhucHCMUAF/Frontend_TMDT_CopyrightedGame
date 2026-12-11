import type { ApiVoucher, Voucher } from "../types/index.ts";
import { vouchers as localVouchers } from "../data/vouchers.ts";
import { formatVND } from "./format.ts";

export interface VoucherCheck {
  voucher: Voucher | null;
  discount: number;
  error: string | null;
}

export type VoucherStatus = "available" | "used" | "expired";
export function fromApiVoucher(a: ApiVoucher): Voucher {
  return {
    code: a.voucherCode.trim().toUpperCase(),
    title: a.voucherName,
    description: `Giảm trực tiếp ${formatVND(a.discountAmount)}`,
    type: "fixed",
    value: a.discountAmount,
    minOrder: 0,
    expiresAt: new Date(`${a.expiredAt}T23:59:59`).toISOString(),
  };
}

// Mã từ API đứng trước, mã mô phỏng làm dự phòng (trùng mã thì ưu tiên API)
export function buildCatalog(api: ApiVoucher[]): Voucher[] {
  const list = api.map(fromApiVoucher);
  const codes = new Set(list.map((v) => v.code));
  return [...list, ...localVouchers.filter((v) => !codes.has(v.code))];
}

export const findInCatalog = (catalog: Voucher[], code: string) =>
  catalog.find((v) => v.code === code.trim().toUpperCase());

export function calcDiscount(v: Voucher, subtotal: number): number {
  const raw =
    v.type === "percent" ? Math.floor((subtotal * v.value) / 100) : v.value;
  const capped = v.maxDiscount ? Math.min(raw, v.maxDiscount) : raw;
  return Math.max(0, Math.min(capped, subtotal));
}

export function voucherStatus(
  v: Voucher,
  usedCodes: string[],
  now: number,
): VoucherStatus {
  if (new Date(v.expiresAt).getTime() < now) return "expired";
  if (usedCodes.includes(v.code)) return "used";
  return "available";
}
g
export function checkVoucher(
  code: string | null,
  subtotal: number,
  usedCodes: string[],
  catalog: Voucher[],
  now: number = Date.now(),
): VoucherCheck {
  if (!code) return { voucher: null, discount: 0, error: null };
  const voucher = findInCatalog(catalog, code);
  const fail = (error: string): VoucherCheck => ({ voucher: null, discount: 0, error });

  if (!voucher) return fail("Mã giảm giá không tồn tại.");
  const status = voucherStatus(voucher, usedCodes, now);
  if (status === "expired") return fail("Mã giảm giá đã hết hạn.");
  if (status === "used") return fail("Bạn đã sử dụng mã giảm giá này rồi.");
  if (subtotal < voucher.minOrder)
    return fail(`Đơn hàng cần tối thiểu ${formatVND(voucher.minOrder)} để dùng mã này.`);
  return { voucher, discount: calcDiscount(voucher, subtotal), error: null };
}
