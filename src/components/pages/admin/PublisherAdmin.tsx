import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBuilding,
  faGamepad,
  faPen,
  faPlus,
  faTrash,
  faTrophy,
} from "@fortawesome/free-solid-svg-icons";
import { API_URL } from "../../../api/api";
import { usePublisherAdmin } from "../../../hooks/usePublisherAdmin";
import { PageHeading } from "./Header";
import { PublisherForm } from "./PublisherForm";
import { ConfirmDialog } from "./ConfirmDialog";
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

  let topPublisher: any = null;
  publishers.forEach((p: any) => {
    if (
      topPublisher === null ||
      gamesOf(p).length > gamesOf(topPublisher).length
    ) {
      topPublisher = p;
    }
  });

  const result = publishers
    .filter((p: any) => p.name.toLowerCase().includes(keyword.toLowerCase()))
    .sort((a: any, b: any) => {
      if (sort === "name") {
        return a.name.localeCompare(b.name);
      }
      return gamesOf(b).length - gamesOf(a).length;
    });

  return (
    <div className="d-flex flex-column admin-page">
      <PageHeading page="Nhà phát hành game" />
      <div className="container p-2">
        <div className="row g-3 mb-3">
          <div className="col-12 col-md-4">
            <div className="admin-stat">
              <div className="admin-stat-icon">
                <FontAwesomeIcon icon={faBuilding} />
              </div>
              <div>
                <div className="admin-stat-label">Tổng nhà phát hành</div>
                <div className="admin-stat-value">{publishers.length}</div>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="admin-stat">
              <div className="admin-stat-icon">
                <FontAwesomeIcon icon={faGamepad} />
              </div>
              <div>
                <div className="admin-stat-label">Tổng game</div>
                <div className="admin-stat-value">{games.length}</div>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="admin-stat">
              <div className="admin-stat-icon">
                <FontAwesomeIcon icon={faTrophy} />
              </div>
              <div className="overflow-hidden">
                <div className="admin-stat-label">Nhiều game nhất</div>
                <div className="admin-stat-text">
                  {topPublisher
                    ? `${topPublisher.name} (${gamesOf(topPublisher).length} game)`
                    : "Chưa có nhà phát hành"}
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
                placeholder="Tìm theo tên nhà phát hành..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
            <select
              className="form-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="name">Tên A - Z</option>
              <option value="games">Nhiều game</option>
            </select>
            <span className="admin-count">{result.length} nhà phát hành</span>
            <button type="button" className="btn btn-danger" onClick={openAdd}>
              <FontAwesomeIcon icon={faPlus} /> Thêm nhà phát hành
            </button>
          </div>

          {loading && <div className="admin-empty">Đang tải dữ liệu...</div>}
          {!loading && result.length === 0 && (
            <div className="admin-empty">Không có nhà phát hành phù hợp.</div>
          )}
          {!loading && result.length > 0 && (
            <div className="admin-table-wrap">
              <table className="admin-table">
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
                      <td>
                        <div className="admin-title">{p.name}</div>
                      </td>
                      <td>
                        <div className="admin-sub">
                          {gamesOf(p).length > 0
                            ? gamesOf(p)
                                .map((g: any) => g.title)
                                .join(", ")
                            : "Chưa có game"}
                        </div>
                      </td>
                      <td className="text-end">
                        <span className="admin-badge">{gamesOf(p).length}</span>
                      </td>
                      <td>
                        <div className="admin-actions">
                          <button
                            type="button"
                            className="admin-btn-icon"
                            title="Sửa nhà phát hành"
                            onClick={() => openEdit(p)}
                          >
                            <FontAwesomeIcon icon={faPen} />
                          </button>
                          <button
                            type="button"
                            className="admin-btn-icon admin-btn-danger"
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
