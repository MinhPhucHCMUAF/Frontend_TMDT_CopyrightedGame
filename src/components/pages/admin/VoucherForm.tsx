import { useState } from "react";
import { API_URL } from "../../../api/api";

const emptyForm = {
  voucherName: "",
  voucherCode: "",
  discountAmount: "",
  voucherImage: "",
  createdAt: new Date().toISOString().slice(0, 10),
  expiredAt: "",
};

export function VoucherForm({
  voucher,
  vouchers,
  onClose,
  onSaved,
}: {
  voucher: any;
  vouchers: any[];
  onClose: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState(
    voucher === null
      ? emptyForm
      : {
          voucherName: voucher.voucherName,
          voucherCode: voucher.voucherCode,
          discountAmount: String(voucher.discountAmount),
          voucherImage: voucher.voucherImage,
          createdAt: voucher.createdAt,
          expiredAt: voucher.expiredAt,
        },
  );
  const [errors, setErrors] = useState<any>({});
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleChange = (e: any) => {
    let value = e.target.value;
    if (e.target.name === "voucherCode") {
      value = value.toUpperCase().split(" ").join("");
    }
    setForm({ ...form, [e.target.name]: value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors: any = {};
    if (form.voucherName.trim().length < 3) {
      newErrors.voucherName = "Tên voucher cần ít nhất 3 ký tự.";
    }
    if (form.voucherCode.trim().length < 4) {
      newErrors.voucherCode = "Mã voucher cần ít nhất 4 ký tự.";
    }
    const existed = vouchers.find(
      (v: any) =>
        v.voucherCode === form.voucherCode.trim() &&
        (voucher === null || String(v.id) !== String(voucher.id)),
    );
    if (existed) {
      newErrors.voucherCode = "Mã voucher này đã có.";
    }
    if (form.discountAmount === "" || Number(form.discountAmount) <= 0) {
      newErrors.discountAmount = "Mức giảm phải lớn hơn 0.";
    }
    if (form.voucherImage.trim() === "") {
      newErrors.voucherImage = "Vui lòng nhập link ảnh voucher.";
    }
    if (form.createdAt === "") {
      newErrors.createdAt = "Vui lòng chọn ngày bắt đầu.";
    }
    if (form.expiredAt === "") {
      newErrors.expiredAt = "Vui lòng chọn ngày hết hạn.";
    } else if (form.expiredAt <= form.createdAt) {
      newErrors.expiredAt = "Ngày hết hạn phải sau ngày bắt đầu.";
    }
    return newErrors;
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setServerError("");
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const data = {
      voucherName: form.voucherName.trim(),
      voucherCode: form.voucherCode.trim(),
      discountAmount: Number(form.discountAmount),
      voucherImage: form.voucherImage.trim(),
      createdAt: form.createdAt,
      expiredAt: form.expiredAt,
    };

    setSaving(true);
    try {
      let res;
      if (voucher === null) {
        res = await fetch(`${API_URL}/vouchers`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
      } else {
        res = await fetch(`${API_URL}/vouchers/${voucher.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
      }
      if (res.ok) {
        onSaved();
      } else {
        setServerError("Lưu không thành công, vui lòng thử lại.");
      }
    } catch (err) {
      console.log(err);
      setServerError("Không kết nối được máy chủ, vui lòng thử lại sau.");
    }
    setSaving(false);
  };

  const inputClass = (name: string) =>
    "form-control" + (errors[name] ? " is-invalid" : "");

  return (
    <div className="admin-modal-backdrop">
      <form className="admin-modal" onSubmit={handleSubmit} noValidate>
        <div className="admin-modal-header">
          <h5 className="mb-0">
            {voucher === null ? "Thêm voucher" : "Sửa voucher"}
          </h5>
          <button
            type="button"
            className="btn-close btn-close-white"
            onClick={onClose}
          ></button>
        </div>

        <div className="admin-modal-body">
          {serverError && (
            <div className="alert alert-danger py-2">{serverError}</div>
          )}
          <div className="row g-3">
            <div className="col-md-7">
              <label className="form-label">Tên voucher</label>
              <input
                name="voucherName"
                className={inputClass("voucherName")}
                value={form.voucherName}
                onChange={handleChange}
                placeholder="Ví dụ: Giảm giá cuối năm"
              />
              <div className="invalid-feedback">{errors.voucherName}</div>
            </div>
            <div className="col-md-5">
              <label className="form-label">Mã voucher</label>
              <input
                name="voucherCode"
                className={inputClass("voucherCode")}
                value={form.voucherCode}
                onChange={handleChange}
                placeholder="Ví dụ: NEWYEAR50"
              />
              <div className="invalid-feedback">{errors.voucherCode}</div>
            </div>
            <div className="col-md-4">
              <label className="form-label">Mức giảm (VNĐ)</label>
              <input
                type="number"
                name="discountAmount"
                min="0"
                step="1000"
                className={inputClass("discountAmount")}
                value={form.discountAmount}
                onChange={handleChange}
              />
              <div className="invalid-feedback">{errors.discountAmount}</div>
            </div>
            <div className="col-md-4">
              <label className="form-label">Ngày bắt đầu</label>
              <input
                type="date"
                name="createdAt"
                className={inputClass("createdAt")}
                value={form.createdAt}
                onChange={handleChange}
              />
              <div className="invalid-feedback">{errors.createdAt}</div>
            </div>
            <div className="col-md-4">
              <label className="form-label">Ngày hết hạn</label>
              <input
                type="date"
                name="expiredAt"
                className={inputClass("expiredAt")}
                value={form.expiredAt}
                onChange={handleChange}
              />
              <div className="invalid-feedback">{errors.expiredAt}</div>
            </div>
            <div className="col-12">
              <label className="form-label">Link ảnh voucher</label>
              <input
                name="voucherImage"
                className={inputClass("voucherImage")}
                value={form.voucherImage}
                onChange={handleChange}
                placeholder="https://..."
              />
              <div className="invalid-feedback">{errors.voucherImage}</div>
            </div>
          </div>
          {form.voucherImage.startsWith("http") && (
            <img
              src={form.voucherImage}
              alt="Xem trước voucher"
              className="admin-voucher-preview rounded mt-3"
            />
          )}
        </div>

        <div className="admin-modal-footer">
          <button
            type="button"
            className="btn btn-outline-light"
            onClick={onClose}
          >
            Hủy
          </button>
          <button type="submit" className="btn btn-danger" disabled={saving}>
            {saving ? "Đang lưu..." : "Lưu voucher"}
          </button>
        </div>
      </form>
    </div>
  );
}
