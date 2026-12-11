import { useMemo } from "react";
import { useAppSelector } from "../store/hooks.ts";
import { selectCartTotal } from "../store/cartSlice.ts";
import { buildCatalog, checkVoucher } from "../utils/voucher.ts";

// Toàn bộ mã giảm giá hiện có (API + mô phỏng)
export function useVoucherCatalog() {
  const api = useAppSelector((s) => s.vouchers.api);
  return useMemo(() => buildCatalog(api), [api]);
}

// Các mã người dùng hiện tại đã dùng 
export function useUsedVoucherCodes(): string[] {
  const user = useAppSelector((s) => s.auth.user);
  const orders = useAppSelector((s) => s.orders.items);
  return useMemo(
    () =>
      orders
        .filter((o) => o.userId === user?.id && o.status !== "cancelled" && o.voucherCode)
        .map((o) => o.voucherCode as string),
    [orders, user],
  );
}

// Tính tạm tính / giảm giá / tổng cho giỏ hàng hiện tại
export function usePricing() {
  const subtotal = useAppSelector(selectCartTotal);
  const code = useAppSelector((s) => s.cart.voucherCode);
  const used = useUsedVoucherCodes();
  const catalog = useVoucherCatalog();
  return useMemo(() => {
    const check = checkVoucher(code, subtotal, used, catalog);
    return { subtotal, code, ...check, total: subtotal - check.discount };
  }, [subtotal, code, used, catalog]);
}
