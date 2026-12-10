import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEye,
  faPen,
  faPlus,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { API_URL } from "../../../api/api";
import { useNewsAdmin } from "../../../hooks/useNewsAdmin";
import { PageHeading } from "./Header";
import { NewsForm } from "./NewsForm";
import { ConfirmDialog } from "./ConfirmDialog";
import "./dashboardstyle.css";
import "./adminstyle.css";

export function NewsAdmin() {
  const { news, loading, loadNews } = useNewsAdmin();
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("Tất cả");
  const [sort, setSort] = useState("newest");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [deleting, setDeleting] = useState<any>(null);
  const [removing, setRemoving] = useState(false);

  const openAdd = () => {
    setEditing(null);
    setShowForm(true);
  };

  const openEdit = (item: any) => {
    setEditing(item);
    setShowForm(true);
  };

  const handleSaved = () => {
    setShowForm(false);
    loadNews();
  };

  const handleDelete = async () => {
    setRemoving(true);
    try {
      await fetch(`${API_URL}/news/${deleting.id}`, { method: "DELETE" });
      setDeleting(null);
      loadNews();
    } catch (err) {
      console.log(err);
    }
    setRemoving(false);
  };

  const categories = ["Tất cả"];
  news.forEach((n: any) => {
    if (!categories.includes(n.category)) {
      categories.push(n.category);
    }
  });

  const totalViews = news.reduce(
    (total: number, n: any) => total + Number(n.views),
    0,
  );

  const result = news
    .filter((n: any) => n.title.toLowerCase().includes(keyword.toLowerCase()))
    .filter((n: any) => category === "Tất cả" || n.category === category)
    .sort((a: any, b: any) => {
      if (sort === "newest") {
        return b.date.localeCompare(a.date);
      }
      return b.views - a.views;
    });

  return (
    <div className="d-flex flex-column text-white">
      <PageHeading page="Quản lý tin tức" />
      <div className="container p-2 text-white">
        <div className="text-info">
          <h5>TỔNG QUAN TIN TỨC</h5>
        </div>
        <div className="container mt-2">
          <div className="row g-3">
            <div className="col-12 col-lg-6">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Tổng bài viết</div>
                <div className="fs-4">{news.length}</div>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Tổng lượt xem</div>
                <div className="fs-4">{totalViews.toLocaleString("vi-VN")}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container p-2 text-white">
        <div className="d-flex justify-content-between align-items-center">
          <div className="text-info">
            <h5>DANH SÁCH BÀI VIẾT</h5>
            <span className="text-secondary small">
              Đang hiển thị: <strong>{result.length}</strong> bài viết
            </span>
          </div>
          <button type="button" className="btn btn-danger" onClick={openAdd}>
            <FontAwesomeIcon icon={faPlus} /> Thêm bài viết
          </button>
        </div>
        <div className="container mt-3">
          <div className="row g-2 mb-3">
            <div className="col-12 col-md-6">
              <input
                type="search"
                className="form-control"
                placeholder="Tìm theo tiêu đề..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
            <div className="col-6 col-md-3">
              <select
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-6 col-md-3">
              <select
                className="form-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="newest">Mới nhất</option>
                <option value="popular">Xem nhiều</option>
              </select>
            </div>
          </div>

          {loading && <p className="text-secondary">Đang tải dữ liệu...</p>}
          {!loading && result.length === 0 && (
            <p className="text-secondary">Không có bài viết phù hợp.</p>
          )}
          {!loading && result.length > 0 && (
            <div className="table-responsive">
              <table className="table table-dark table-hover align-middle">
                <thead>
                  <tr>
                    <th>Ảnh</th>
                    <th>Bài viết</th>
                    <th>Chuyên mục</th>
                    <th>Ngày đăng</th>
                    <th className="text-end">Lượt xem</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {result.map((n: any) => (
                    <tr key={n.id}>
                      <td>
                        <img
                          src={n.image}
                          alt={n.title}
                          className="admin-thumb rounded"
                        />
                      </td>
                      <td>
                        <div className="fw-bold">{n.title}</div>
                        <div className="admin-sub text-secondary small">
                          {n.summary}
                        </div>
                      </td>
                      <td>
                        <span className="badge text-bg-warning">
                          {n.category}
                        </span>
                      </td>
                      <td className="text-nowrap">
                        {new Date(n.date).toLocaleDateString("vi-VN")}
                      </td>
                      <td className="text-end">
                        {Number(n.views).toLocaleString("vi-VN")}
                      </td>
                      <td>
                        <div className="d-flex gap-1">
                          <Link
                            to={"/tin-tuc/" + n.id}
                            target="_blank"
                            className="btn btn-sm btn-outline-info"
                            title="Xem bài viết"
                          >
                            <FontAwesomeIcon icon={faEye} />
                          </Link>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-warning"
                            title="Sửa bài viết"
                            onClick={() => openEdit(n)}
                          >
                            <FontAwesomeIcon icon={faPen} />
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            title="Xóa bài viết"
                            onClick={() => setDeleting(n)}
                          >
                            <FontAwesomeIcon icon={faTrash} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showForm && (
        <NewsForm
          news={editing}
          categories={categories.filter((item) => item !== "Tất cả")}
          onClose={() => setShowForm(false)}
          onSaved={handleSaved}
        />
      )}

      {deleting && (
        <ConfirmDialog
          title="Xóa bài viết"
          message={`Bạn chắc chắn muốn xóa bài "${deleting.title}"? Bài viết sẽ không còn hiển thị trên trang Tin tức.`}
          loading={removing}
          onCancel={() => setDeleting(null)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
}
