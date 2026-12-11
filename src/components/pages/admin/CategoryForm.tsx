import { useState } from "react";
import { API_URL } from "../../../api/api";

export function CategoryForm({
  category,
  categories,
  onClose,
  onSaved,
}: {
  category: any;
  categories: any[];
  onClose: () => void;
  onSaved: () => void;
}) {
  const [name, setName] = useState(category === null ? "" : category.name);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const value = name.trim();
    if (value.length < 2) {
      setError("Tên thể loại cần ít nhất 2 ký tự.");
      return;
    }
    const existed = categories.find(
      (c: any) =>
        c.name.toLowerCase() === value.toLowerCase() &&
        (category === null || String(c.id) !== String(category.id)),
    );
    if (existed) {
      setError("Thể loại này đã có.");
      return;
    }

    setSaving(true);
    try {
      let res;
      if (category === null) {
        res = await fetch(`${API_URL}/category-game`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: value }),
        });
      } else {
        res = await fetch(`${API_URL}/category-game/${category.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: value }),
        });
      }
      if (res.ok) {
        onSaved();
      } else {
        setError("Lưu không thành công, vui lòng thử lại.");
      }
    } catch (err) {
      console.log(err);
      setError("Không kết nối được máy chủ, vui lòng thử lại sau.");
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
            {category === null ? "Thêm thể loại" : "Sửa thể loại"}
          </h5>
          <button
            type="button"
            className="btn-close btn-close-white"
            onClick={onClose}
          ></button>
        </div>

        <div className="admin-modal-body">
          <label className="form-label">Tên thể loại</label>
          <input
            className={"form-control" + (error ? " is-invalid" : "")}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            placeholder="Ví dụ: Chiến thuật"
            autoFocus
          />
          <div className="invalid-feedback">{error}</div>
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
            {saving ? "Đang lưu..." : "Lưu thể loại"}
          </button>
        </div>
      </form>
    </div>
  );
}
