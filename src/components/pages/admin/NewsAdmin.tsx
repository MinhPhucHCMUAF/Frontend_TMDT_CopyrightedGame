import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEye,
  faFire,
  faNewspaper,
  faPen,
  faPlus,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { API_URL } from "../../../api/api";
import { useNewsAdmin } from "../../../hooks/useNewsAdmin";
import { PageHeading } from "./Header";
import { NewsForm } from "./NewsForm";
import { ConfirmDialog } from "./ConfirmDialog";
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
  let topNews: any = null;
  news.forEach((n: any) => {
    if (topNews === null || n.views > topNews.views) {
      topNews = n;
    }
  });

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
    <div className="d-flex flex-column admin-page">
      <PageHeading page="Quản lý tin tức" />
      <div className="container p-2">
        <div className="row g-3 mb-3">
          <div className="col-12 col-md-4">
            <div className="admin-stat">
              <div className="admin-stat-icon">
                <FontAwesomeIcon icon={faNewspaper} />
              </div>
              <div>
                <div className="admin-stat-label">Tổng bài viết</div>
                <div className="admin-stat-value">{news.length}</div>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="admin-stat">
              <div className="admin-stat-icon">
                <FontAwesomeIcon icon={faEye} />
              </div>
              <div>
                <div className="admin-stat-label">Tổng lượt xem</div>
                <div className="admin-stat-value">
                  {totalViews.toLocaleString("vi-VN")}
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="admin-stat">
              <div className="admin-stat-icon">
                <FontAwesomeIcon icon={faFire} />
              </div>
              <div className="overflow-hidden">
                <div className="admin-stat-label">Xem nhiều nhất</div>
                <div className="admin-stat-text">
                  {topNews ? topNews.title : "Chưa có bài viết"}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="admin-box">
          <div className="admin-toolbar">
            <div className="admin-search">
              <input
                type="search"
                className="form-control"
                placeholder="Tìm theo tiêu đề..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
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
            <select
              className="form-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="newest">Mới nhất</option>
              <option value="popular">Xem nhiều</option>
            </select>
            <span className="admin-count">{result.length} bài viết</span>
            <button type="button" className="btn btn-danger" onClick={openAdd}>
              <FontAwesomeIcon icon={faPlus} /> Thêm bài viết
            </button>
          </div>

          {loading && <div className="admin-empty">Đang tải dữ liệu...</div>}
          {!loading && result.length === 0 && (
            <div className="admin-empty">Không có bài viết phù hợp.</div>
          )}
          {!loading && result.length > 0 && (
            <div className="admin-table-wrap">
              <table className="admin-table">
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
                          className="admin-thumb"
                        />
                      </td>
                      <td>
                        <div className="admin-title">{n.title}</div>
                        <div className="admin-sub">{n.summary}</div>
                      </td>
                      <td>
                        <span className="admin-badge">{n.category}</span>
                      </td>
                      <td className="text-nowrap">
                        {new Date(n.date).toLocaleDateString("vi-VN")}
                      </td>
                      <td className="text-end">
                        {Number(n.views).toLocaleString("vi-VN")}
                      </td>
                      <td>
                        <div className="admin-actions">
                          <Link
                            to={"/tin-tuc/" + n.id}
                            target="_blank"
                            className="admin-btn-icon"
                            title="Xem bài viết"
                          >
                            <FontAwesomeIcon icon={faEye} />
                          </Link>
                          <button
                            type="button"
                            className="admin-btn-icon"
                            title="Sửa bài viết"
                            onClick={() => openEdit(n)}
                          >
                            <FontAwesomeIcon icon={faPen} />
                          </button>
                          <button
                            type="button"
                            className="admin-btn-icon admin-btn-danger"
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
