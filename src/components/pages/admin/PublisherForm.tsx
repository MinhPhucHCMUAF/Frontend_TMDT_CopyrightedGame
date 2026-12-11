import { useState } from "react";
import { API_URL } from "../../../api/api";

export function PublisherForm({
  publisher,
  publishers,
  onClose,
  onSaved,
}: {
  publisher: any;
  publishers: any[];
  onClose: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState(
    publisher === null
      ? { name: "", image: "" }
      : { name: publisher.name, image: publisher.image },
  );
  const [errors, setErrors] = useState<any>({});
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setServerError("");
    const name = form.name.trim();
    const image = form.image.trim();
    const newErrors: any = {};
    if (name.length < 2) {
      newErrors.name = "Tên nhà phát hành cần ít nhất 2 ký tự.";
    }
    const existed = publishers.find(
      (p: any) =>
        p.name.toLowerCase() === name.toLowerCase() &&
        (publisher === null || String(p.id) !== String(publisher.id)),
    );
    if (existed) {
      newErrors.name = "Nhà phát hành này đã có.";
    }
    if (!image.startsWith("http")) {
      newErrors.image = "Link logo phải bắt đầu bằng http:// hoặc https://";
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setSaving(true);
    try {
      let res;
      if (publisher === null) {
        res = await fetch(`${API_URL}/publisher-game`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, image }),
        });
      } else {
        res = await fetch(`${API_URL}/publisher-game/${publisher.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, image }),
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

  return (
    <div className="admin-modal-backdrop">
      <form
        className="admin-modal admin-modal-sm"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="admin-modal-header">
          <h5 className="mb-0">
            {publisher === null ? "Thêm nhà phát hành" : "Sửa nhà phát hành"}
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
          <div className="mb-3">
            <label className="form-label">Tên nhà phát hành</label>
            <input
              name="name"
              className={"form-control" + (errors.name ? " is-invalid" : "")}
              value={form.name}
              onChange={handleChange}
              placeholder="Ví dụ: Rockstar Games"
            />
            <div className="invalid-feedback">{errors.name}</div>
          </div>
          <div>
            <label className="form-label">Link logo</label>
            <input
              name="image"
              className={"form-control" + (errors.image ? " is-invalid" : "")}
              value={form.image}
              onChange={handleChange}
              placeholder="https://..."
            />
            <div className="invalid-feedback">{errors.image}</div>
          </div>
          {form.image.startsWith("http") && (
            <div className="admin-logo mt-3">
              <img src={form.image} alt="Xem trước logo" />
            </div>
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
            {saving ? "Đang lưu..." : "Lưu nhà phát hành"}
          </button>
        </div>
      </form>
    </div>
  );
}
