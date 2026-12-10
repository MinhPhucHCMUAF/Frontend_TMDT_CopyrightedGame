import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { API_URL } from "../../../api/api";
import { useCategoryAdmin } from "../../../hooks/useCategoryAdmin";
import { PageHeading } from "./Header";
import { CategoryForm } from "./CategoryForm";
import { ConfirmDialog } from "./ConfirmDialog";
import "./dashboardstyle.css";
import "./adminstyle.css";

export function CategoryAdmin() {
  const { categories, games, loading, loadCategories } = useCategoryAdmin();
  const [keyword, setKeyword] = useState("");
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
    loadCategories();
  };

  const handleDelete = async () => {
    setRemoving(true);
    try {
      await fetch(`${API_URL}/category-game/${deleting.id}`, {
        method: "DELETE",
      });
      setDeleting(null);
      loadCategories();
    } catch (err) {
      console.log(err);
    }
    setRemoving(false);
  };

  const gamesOf = (category: any) =>
    games.filter((g: any) => String(g.categoryID) === String(category.id));

  const result = categories.filter((c: any) =>
    c.name.toLowerCase().includes(keyword.toLowerCase()),
  );

  return (
    <div className="d-flex flex-column text-white">
      <PageHeading page="Thể loại game" />
      <div className="container p-2 text-white">
        <div className="text-info">
          <h5>TỔNG QUAN THỂ LOẠI</h5>
        </div>
        <div className="container mt-2">
          <div className="row g-3">
            <div className="col-12 col-lg-6">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Tổng thể loại</div>
                <div className="fs-4">{categories.length}</div>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Tổng sản phẩm game</div>
                <div className="fs-4">{games.length}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container p-2 text-white">
        <div className="d-flex justify-content-between align-items-center">
          <div className="text-info">
            <h5>DANH SÁCH THỂ LOẠI</h5>
            <span className="text-secondary small">
              Đang hiển thị: <strong>{result.length}</strong> thể loại
            </span>
          </div>
          <button type="button" className="btn btn-danger" onClick={openAdd}>
            <FontAwesomeIcon icon={faPlus} /> Thêm thể loại
          </button>
        </div>
        <div className="container mt-3">
          <div className="row g-2 mb-3">
            <div className="col-12 col-md-6">
              <input
                type="search"
                className="form-control"
                placeholder="Tìm theo tên thể loại..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
          </div>

          {loading && <p className="text-secondary">Đang tải dữ liệu...</p>}
          {!loading && result.length === 0 && (
            <p className="text-secondary">Không có thể loại phù hợp.</p>
          )}
          {!loading && result.length > 0 && (
            <div className="table-responsive">
              <table className="table table-dark table-hover align-middle">
                <thead>
                  <tr>
                    <th>STT</th>
                    <th>Tên thể loại</th>
                    <th>Game thuộc thể loại</th>
                    <th className="text-end">Số game</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {result.map((c: any, index: number) => (
                    <tr key={c.id}>
                      <td>{index + 1}</td>
                      <td className="fw-bold">{c.name}</td>
                      <td className="text-secondary small">
                        {gamesOf(c).length > 0
                          ? gamesOf(c)
                              .map((g: any) => g.title)
                              .join(", ")
                          : "Chưa có game"}
                      </td>
                      <td className="text-end">
                        <span className="badge text-bg-warning">
                          {gamesOf(c).length}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex gap-1">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-warning"
                            title="Sửa thể loại"
                            onClick={() => openEdit(c)}
                          >
                            <FontAwesomeIcon icon={faPen} />
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            title={
                              gamesOf(c).length > 0
                                ? "Còn game thuộc thể loại này, không thể xóa"
                                : "Xóa thể loại"
                            }
                            disabled={gamesOf(c).length > 0}
                            onClick={() => setDeleting(c)}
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
        <CategoryForm
          category={editing}
          categories={categories}
          onClose={() => setShowForm(false)}
          onSaved={handleSaved}
        />
      )}

      {deleting && (
        <ConfirmDialog
          title="Xóa thể loại"
          message={`Bạn chắc chắn muốn xóa thể loại "${deleting.name}"?`}
          loading={removing}
          onCancel={() => setDeleting(null)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
}
