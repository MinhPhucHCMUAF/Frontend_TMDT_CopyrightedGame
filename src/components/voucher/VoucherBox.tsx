import { useState, type FormEvent } from "react";
import { useAppDispatch } from "../../store/hooks.ts";
import { applyVoucher, removeVoucher } from "../../store/cartSlice.ts";
import {
  usePricing,
  useUsedVoucherCodes,
  useVoucherCatalog,
} from "../../hooks/usePricing.ts";
import { checkVoucher, findInCatalog } from "../../utils/voucher.ts";
import { formatVND } from "../../utils/format.ts";

export function VoucherBox() {
  const dispatch = useAppDispatch();
  const used = useUsedVoucherCodes();
  const catalog = useVoucherCatalog();
  const { subtotal, code, voucher, discount, error } = usePricing();
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("");

  const handleApply = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return setMessage("Vui lòng nhập mã giảm giá.");
    const found = findInCatalog(catalog, text);
    const check = checkVoucher(text, subtotal, used, catalog);
    if (!found || check.error)
      return setMessage(check.error ?? "Mã giảm giá không tồn tại.");
    dispatch(applyVoucher(found.code));
    setInput("");
    setMessage("");
  };

  return (
    <div>
      <label className="form-label fw-semibold mb-1">Mã giảm giá</label>

      {code && (
        <div
          className={`alert ${error ? "alert-danger" : "alert-success"} py-2 d-flex justify-content-between align-items-center gap-2 mb-2`}
        >
          <div className="small">
            <strong>{code}</strong>
            {voucher && <> giảm {formatVND(discount)}</>}
            {error && <div>{error}</div>}
          </div>
          <button
            type="button"
            className="btn btn-sm btn-outline-dark"
            onClick={() => dispatch(removeVoucher())}
          >
            Gỡ
          </button>
        </div>
      )}

      {!code && (
        <form className="d-flex gap-2" onSubmit={handleApply} noValidate>
          <input
            className={`form-control ${message ? "is-invalid" : ""}`}
            placeholder="Nhập mã (VD: WELCOME10)"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setMessage("");
            }}
          />
          <button className="btn btn-outline-dark text-nowrap">Áp dụng</button>
        </form>
      )}
      {message && <div className="text-danger small mt-1">{message}</div>}
    </div>
  );
}
