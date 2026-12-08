import type { Voucher } from "../types/index.ts";
import { findVoucher } from "../data/vouchers.ts";
import { formatVND } from "./format.ts";

export interface VoucherCheck {
  voucher: Voucher | null;
  discount: number;
  error: string | null;
}

export type VoucherStatus = "available" | "used" | "expired";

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

// Kiểm tra mã có áp dụng được cho giỏ hàng hiện tại không
export function checkVoucher(
  code: string | null,
  subtotal: number,
  usedCodes: string[],
  now: number = Date.now(),
): VoucherCheck {
  if (!code) return { voucher: null, discount: 0, error: null };
  const voucher = findVoucher(code);
  const fail = (error: string): VoucherCheck => ({ voucher: null, discount: 0, error });

  if (!voucher) return fail("Mã giảm giá không tồn tại.");
  const status = voucherStatus(voucher, usedCodes, now);
  if (status === "expired") return fail("Mã giảm giá đã hết hạn.");
  if (status === "used") return fail("Bạn đã sử dụng mã giảm giá này rồi.");
  if (subtotal < voucher.minOrder)
    return fail(`Đơn hàng cần tối thiểu ${formatVND(voucher.minOrder)} để dùng mã này.`);
  return { voucher, discount: calcDiscount(voucher, subtotal), error: null };
}
