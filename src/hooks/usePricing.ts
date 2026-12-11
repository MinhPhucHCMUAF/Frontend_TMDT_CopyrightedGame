import { useMemo } from "react";
import { useAppSelector } from "../store/hooks.ts";
import { selectCartTotal } from "../store/cartSlice.ts";
import { buildCatalog, checkVoucher } from "../utils/voucher.ts";

export function useVoucherCatalog() {
  const api = useAppSelector((s) => s.vouchers.api);
  return useMemo(() => buildCatalog(api), [api]);
}

export function useUsedVoucherCodes(): string[] {
  const user = useAppSelector((s) => s.auth.user);
  const orders = useAppSelector((s) => s.orders.items);
  return useMemo(
    () =>
      orders
        .filter(
          (o) =>
            o.userId === user?.id && o.status !== "cancelled" && o.voucherCode,
        )
        .map((o) => o.voucherCode as string),
    [orders, user],
  );
}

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
