import { useState } from "react";
import { API_URL } from "../../../api/api";

const emptyForm = {
  title: "",
  summary: "",
  detail: "",
  categoryID: "",
  publisherID: "",
  image: "",
  date: new Date().toISOString().slice(0, 10),
  price: "",
  os: "",
  cpu: "",
  ram: "",
  gpu: "",
  storage: "",
};

const toId = (value: string) => (isNaN(Number(value)) ? value : Number(value));

function validate(form: any) {
  const errors: any = {};
  if (form.title.trim().length < 2) {
    errors.title = "Tên game cần ít nhất 2 ký tự.";
  }
  if (form.summary.trim().length < 20) {
    errors.summary = "Mô tả ngắn cần ít nhất 20 ký tự.";
  }
  if (form.detail.trim() === "") {
    errors.detail = "Vui lòng nhập giới thiệu chi tiết.";
  }
  if (form.categoryID === "") {
    errors.categoryID = "Vui lòng chọn thể loại.";
  }
  if (form.publisherID === "") {
    errors.publisherID = "Vui lòng chọn nhà phát hành.";
  }
  if (!form.image.startsWith("http")) {
    errors.image = "Link ảnh phải bắt đầu bằng http:// hoặc https://";
  }
  if (form.date === "") {
    errors.date = "Vui lòng chọn ngày phát hành.";
  }
  if (form.price === "" || Number(form.price) <= 0) {
    errors.price = "Giá phải lớn hơn 0.";
  }
  return errors;
}

export function GameForm({
  game,
  categories,
  publishers,
  onClose,
  onSaved,
}: {
  game: any;
  categories: any[];
  publishers: any[];
  onClose: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState(
    game === null
      ? emptyForm
      : {
          title: game.title,
          summary: game.summary,
          detail: game.detail,
          categoryID: String(game.categoryID),
          publisherID: String(game.publisherID),
          image: game.image,
          date: game.date,
          price: String(game.price),
          os: game.os || "",
          cpu: game.cpu || "",
          ram: game.ram || "",
          gpu: game.gpu || "",
          storage: game.storage || "",
        },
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
    const newErrors = validate(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const data = {
      title: form.title.trim(),
      summary: form.summary.trim(),
      detail: form.detail.trim(),
      categoryID: toId(form.categoryID),
      publisherID: toId(form.publisherID),
      image: form.image.trim(),
      date: form.date,
      price: Number(form.price),
      os: form.os.trim(),
      cpu: form.cpu.trim(),
      ram: form.ram.trim(),
      gpu: form.gpu.trim(),
      storage: form.storage.trim(),
    };

    setSaving(true);
    try {
      let res;
      if (game === null) {
        res = await fetch(`${API_URL}/product-game`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...data, rating: [], download: 0 }),
        });
      } else {
        res = await fetch(`${API_URL}/product-game/${game.id}`, {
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
          <h5 className="mb-0">{game === null ? "Thêm game" : "Sửa game"}</h5>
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
            <label className="form-label">Tên game</label>
            <input
              name="title"
              className={inputClass("title")}
              value={form.title}
              onChange={handleChange}
            />
            <div className="invalid-feedback">{errors.title}</div>
          </div>

          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <label className="form-label">Thể loại</label>
              <select
                name="categoryID"
                className={
                  "form-select" + (errors.categoryID ? " is-invalid" : "")
                }
                value={form.categoryID}
                onChange={handleChange}
              >
                <option value="">-- Chọn thể loại --</option>
                {categories.map((c: any) => (
                  <option key={c.id} value={String(c.id)}>
                    {c.name}
                  </option>
                ))}
              </select>
              <div className="invalid-feedback">{errors.categoryID}</div>
            </div>
            <div className="col-md-6">
              <label className="form-label">Nhà phát hành</label>
              <select
                name="publisherID"
                className={
                  "form-select" + (errors.publisherID ? " is-invalid" : "")
                }
                value={form.publisherID}
                onChange={handleChange}
              >
                <option value="">-- Chọn nhà phát hành --</option>
                {publishers.map((p: any) => (
                  <option key={p.id} value={String(p.id)}>
                    {p.name}
                  </option>
                ))}
              </select>
              <div className="invalid-feedback">{errors.publisherID}</div>
            </div>
            <div className="col-md-6">
              <label className="form-label">Giá (VNĐ)</label>
              <input
                type="number"
                name="price"
                min="0"
                step="1000"
                className={inputClass("price")}
                value={form.price}
                onChange={handleChange}
              />
              <div className="invalid-feedback">{errors.price}</div>
            </div>
            <div className="col-md-6">
              <label className="form-label">Ngày phát hành</label>
              <input
                type="date"
                name="date"
                className={inputClass("date")}
                value={form.date}
                onChange={handleChange}
              />
              <div className="invalid-feedback">{errors.date}</div>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Link ảnh</label>
            <div className="d-flex gap-3 align-items-start">
              <div className="flex-grow-1">
                <input
                  name="image"
                  className={inputClass("image")}
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://..."
                />
                <div className="invalid-feedback">{errors.image}</div>
              </div>
              {form.image.startsWith("http") && (
                <img src={form.image} alt="Xem trước" className="admin-thumb" />
              )}
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Mô tả ngắn</label>
            <textarea
              name="summary"
              rows={2}
              className={inputClass("summary")}
              value={form.summary}
              onChange={handleChange}
            />
            <div className="invalid-feedback">{errors.summary}</div>
          </div>

          <div className="mb-3">
            <label className="form-label">Giới thiệu chi tiết</label>
            <textarea
              name="detail"
              rows={4}
              className={inputClass("detail")}
              value={form.detail}
              onChange={handleChange}
            />
            <div className="invalid-feedback">{errors.detail}</div>
          </div>

          <div className="admin-form-section">CẤU HÌNH TỐI THIỂU</div>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Hệ điều hành</label>
              <input
                name="os"
                className="form-control"
                value={form.os}
                onChange={handleChange}
                placeholder="Windows 10 64-bit"
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">CPU</label>
              <input
                name="cpu"
                className="form-control"
                value={form.cpu}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">RAM</label>
              <input
                name="ram"
                className="form-control"
                value={form.ram}
                onChange={handleChange}
                placeholder="8 GB"
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Card đồ họa</label>
              <input
                name="gpu"
                className="form-control"
                value={form.gpu}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Dung lượng</label>
              <input
                name="storage"
                className="form-control"
                value={form.storage}
                onChange={handleChange}
                placeholder="50 GB"
              />
            </div>
          </div>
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
            {saving ? "Đang lưu..." : "Lưu game"}
          </button>
        </div>
      </form>
    </div>
  );
}
