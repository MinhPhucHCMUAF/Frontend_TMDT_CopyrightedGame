import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { API_URL } from "../../../api/api";
import { usePublisherAdmin } from "../../../hooks/usePublisherAdmin";
import { PageHeading } from "./Header";
import { PublisherForm } from "./PublisherForm";
import { ConfirmDialog } from "./ConfirmDialog";
import "./dashboardstyle.css";
import "./adminstyle.css";

export function PublisherAdmin() {
  const { publishers, games, loading, loadPublishers } = usePublisherAdmin();
  const [keyword, setKeyword] = useState("");
  const [sort, setSort] = useState("name");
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
    loadPublishers();
  };

  const handleDelete = async () => {
    setRemoving(true);
    try {
      await fetch(`${API_URL}/publisher-game/${deleting.id}`, {
        method: "DELETE",
      });
      setDeleting(null);
      loadPublishers();
    } catch (err) {
      console.log(err);
    }
    setRemoving(false);
  };

  const gamesOf = (publisher: any) =>
    games.filter((g: any) => String(g.publisherID) === String(publisher.id));

  const result = publishers
    .filter((p: any) => p.name.toLowerCase().includes(keyword.toLowerCase()))
    .sort((a: any, b: any) => {
      if (sort === "name") {
        return a.name.localeCompare(b.name);
      }
      return gamesOf(b).length - gamesOf(a).length;
    });

  return (
    <div className="d-flex flex-column text-white">
      <PageHeading page="Nhà phát hành game" />
      <div className="container p-2 text-white">
        <div className="text-info">
          <h5>TỔNG QUAN NHÀ PHÁT HÀNH</h5>
        </div>
        <div className="container mt-2">
          <div className="row g-3">
            <div className="col-12 col-lg-6">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Tổng nhà phát hành</div>
                <div className="fs-4">{publishers.length}</div>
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
            <h5>DANH SÁCH NHÀ PHÁT HÀNH</h5>
            <span className="text-secondary small">
              Đang hiển thị: <strong>{result.length}</strong> nhà phát hành
            </span>
          </div>
          <button type="button" className="btn btn-danger" onClick={openAdd}>
            <FontAwesomeIcon icon={faPlus} /> Thêm nhà phát hành
          </button>
        </div>
        <div className="container mt-3">
          <div className="row g-2 mb-3">
            <div className="col-12 col-md-8">
              <input
                type="search"
                className="form-control"
                placeholder="Tìm theo tên nhà phát hành..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
            <div className="col-12 col-md-4">
              <select
                className="form-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="name">Tên A - Z</option>
                <option value="games">Nhiều game</option>
              </select>
            </div>
          </div>

          {loading && <p className="text-secondary">Đang tải dữ liệu...</p>}
          {!loading && result.length === 0 && (
            <p className="text-secondary">Không có nhà phát hành phù hợp.</p>
          )}
          {!loading && result.length > 0 && (
            <div className="table-responsive">
              <table className="table table-dark table-hover align-middle">
                <thead>
                  <tr>
                    <th>STT</th>
                    <th>Logo</th>
                    <th>Nhà phát hành</th>
                    <th>Game đã phát hành</th>
                    <th className="text-end">Số game</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {result.map((p: any, index: number) => (
                    <tr key={p.id}>
                      <td>{index + 1}</td>
                      <td>
                        <div className="admin-logo">
                          <img src={p.image} alt={p.name} />
                        </div>
                      </td>
                      <td className="fw-bold">{p.name}</td>
                      <td className="text-secondary small">
                        {gamesOf(p).length > 0
                          ? gamesOf(p)
                              .map((g: any) => g.title)
                              .join(", ")
                          : "Chưa có game"}
                      </td>
                      <td className="text-end">
                        <span className="badge text-bg-warning">
                          {gamesOf(p).length}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex gap-1">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-warning"
                            title="Sửa nhà phát hành"
                            onClick={() => openEdit(p)}
                          >
                            <FontAwesomeIcon icon={faPen} />
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            title={
                              gamesOf(p).length > 0
                                ? "Còn game của nhà phát hành này, không thể xóa"
                                : "Xóa nhà phát hành"
                            }
                            disabled={gamesOf(p).length > 0}
                            onClick={() => setDeleting(p)}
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
        <PublisherForm
          publisher={editing}
          publishers={publishers}
          onClose={() => setShowForm(false)}
          onSaved={handleSaved}
        />
      )}

      {deleting && (
        <ConfirmDialog
          title="Xóa nhà phát hành"
          message={`Bạn chắc chắn muốn xóa nhà phát hành "${deleting.name}"?`}
          loading={removing}
          onCancel={() => setDeleting(null)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
}
