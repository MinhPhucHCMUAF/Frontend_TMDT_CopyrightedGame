import { useState } from "react";
import { API_URL } from "../../../api/api";

const emptyForm = {
  title: "",
  category: "",
  summary: "",
  image: "",
  date: new Date().toISOString().slice(0, 10),
  content: "",
};

function validate(form: any) {
  const errors: any = {};
  if (form.title.trim().length < 10) {
    errors.title = "Tiêu đề cần ít nhất 10 ký tự.";
  }
  if (form.category.trim() === "") {
    errors.category = "Vui lòng nhập chuyên mục.";
  }
  if (form.summary.trim().length < 20) {
    errors.summary = "Tóm tắt cần ít nhất 20 ký tự.";
  }
  if (!form.image.startsWith("http")) {
    errors.image = "Link ảnh phải bắt đầu bằng http:// hoặc https://";
  }
  if (form.date === "") {
    errors.date = "Vui lòng chọn ngày đăng.";
  }
  if (form.content.trim() === "") {
    errors.content = "Vui lòng nhập nội dung bài viết.";
  }
  return errors;
}

export function NewsForm({
  news,
  categories,
  onClose,
  onSaved,
}: {
  news: any;
  categories: string[];
  onClose: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState(
    news === null
      ? emptyForm
      : {
          title: news.title,
          category: news.category,
          summary: news.summary,
          image: news.image,
          date: news.date,
          content: news.content.join("\n"),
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
      category: form.category.trim(),
      summary: form.summary.trim(),
      image: form.image.trim(),
      date: form.date,
      content: form.content
        .split("\n")
        .map((line: string) => line.trim())
        .filter((line: string) => line !== ""),
    };

    setSaving(true);
    try {
      let res;
      if (news === null) {
        res = await fetch(`${API_URL}/news`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...data, views: 0 }),
        });
      } else {
        res = await fetch(`${API_URL}/news/${news.id}`, {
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

  return (
    <div className="admin-modal-backdrop">
      <form className="admin-modal" onSubmit={handleSubmit} noValidate>
        <div className="admin-modal-header">
          <h5 className="mb-0">
            {news === null ? "Thêm bài viết" : "Sửa bài viết"}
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
            <label className="form-label">Tiêu đề</label>
            <input
              name="title"
              className={"form-control" + (errors.title ? " is-invalid" : "")}
              value={form.title}
              onChange={handleChange}
            />
            <div className="invalid-feedback">{errors.title}</div>
          </div>

          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <label className="form-label">Chuyên mục</label>
              <input
                name="category"
                list="news-categories"
                className={
                  "form-control" + (errors.category ? " is-invalid" : "")
                }
                value={form.category}
                onChange={handleChange}
                placeholder="Chọn hoặc nhập chuyên mục mới"
              />
              <datalist id="news-categories">
                {categories.map((item) => (
                  <option key={item} value={item} />
                ))}
              </datalist>
              <div className="invalid-feedback">{errors.category}</div>
            </div>
            <div className="col-md-6">
              <label className="form-label">Ngày đăng</label>
              <input
                type="date"
                name="date"
                className={"form-control" + (errors.date ? " is-invalid" : "")}
                value={form.date}
                onChange={handleChange}
              />
              <div className="invalid-feedback">{errors.date}</div>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Tóm tắt</label>
            <textarea
              name="summary"
              rows={2}
              className={"form-control" + (errors.summary ? " is-invalid" : "")}
              value={form.summary}
              onChange={handleChange}
            />
            <div className="invalid-feedback">{errors.summary}</div>
          </div>

          <div className="mb-3">
            <label className="form-label">Link ảnh</label>
            <div className="d-flex gap-3 align-items-start">
              <div className="flex-grow-1">
                <input
                  name="image"
                  className={
                    "form-control" + (errors.image ? " is-invalid" : "")
                  }
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://res.cloudinary.com/..."
                />
                <div className="invalid-feedback">{errors.image}</div>
              </div>
              {form.image.startsWith("http") && (
                <img
                  src={form.image}
                  alt="Ảnh xem trước"
                  className="admin-thumb"
                />
              )}
            </div>
          </div>

          <div>
            <label className="form-label">Nội dung</label>
            <textarea
              name="content"
              rows={6}
              className={"form-control" + (errors.content ? " is-invalid" : "")}
              value={form.content}
              onChange={handleChange}
              placeholder="Mỗi dòng là một đoạn văn"
            />
            <div className="invalid-feedback">{errors.content}</div>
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
            {saving ? "Đang lưu..." : "Lưu bài viết"}
          </button>
        </div>
      </form>
    </div>
  );
}
