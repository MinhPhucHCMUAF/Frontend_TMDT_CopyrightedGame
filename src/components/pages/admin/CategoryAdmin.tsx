import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGamepad,
  faPen,
  faPlus,
  faTableCellsLarge,
  faTrophy,
} from "@fortawesome/free-solid-svg-icons";
import { useCategoryAdmin } from "../../../hooks/useCategoryAdmin";
import { PageHeading } from "./Header";
import { CategoryForm } from "./CategoryForm";
import "./adminstyle.css";

export function CategoryAdmin() {
  const { categories, games, loading, loadCategories } = useCategoryAdmin();
  const [keyword, setKeyword] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);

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

  const gamesOf = (category: any) =>
    games.filter((g: any) => String(g.categoryID) === String(category.id));

  let topCategory: any = null;
  categories.forEach((c: any) => {
    if (
      topCategory === null ||
      gamesOf(c).length > gamesOf(topCategory).length
    ) {
      topCategory = c;
    }
  });

  const result = categories.filter((c: any) =>
    c.name.toLowerCase().includes(keyword.toLowerCase()),
  );

  return (
    <div className="d-flex flex-column admin-page">
      <PageHeading page="Thể loại game" />
      <div className="container p-2">
        <div className="row g-3 mb-3">
          <div className="col-12 col-md-4">
            <div className="admin-stat">
              <div className="admin-stat-icon">
                <FontAwesomeIcon icon={faTableCellsLarge} />
              </div>
              <div>
                <div className="admin-stat-label">Tổng thể loại</div>
                <div className="admin-stat-value">{categories.length}</div>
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
                  {topCategory
                    ? `${topCategory.name} (${gamesOf(topCategory).length} game)`
                    : "Chưa có thể loại"}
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
                placeholder="Tìm theo tên thể loại..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
            <span className="admin-count">{result.length} thể loại</span>
            <button type="button" className="btn btn-danger" onClick={openAdd}>
              <FontAwesomeIcon icon={faPlus} /> Thêm thể loại
            </button>
          </div>

          {loading && <div className="admin-empty">Đang tải dữ liệu...</div>}
          {!loading && result.length === 0 && (
            <div className="admin-empty">Không có thể loại phù hợp.</div>
          )}
          {!loading && result.length > 0 && (
            <div className="admin-table-wrap">
              <table className="admin-table">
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
                      <td>
                        <div className="admin-title">{c.name}</div>
                      </td>
                      <td>
                        <div className="admin-sub">
                          {gamesOf(c).length > 0
                            ? gamesOf(c)
                                .map((g: any) => g.title)
                                .join(", ")
                            : "Chưa có game"}
                        </div>
                      </td>
                      <td className="text-end">
                        <span className="admin-badge">{gamesOf(c).length}</span>
                      </td>
                      <td>
                        <div className="admin-actions">
                          <button
                            type="button"
                            className="admin-btn-icon"
                            title="Sửa thể loại"
                            onClick={() => openEdit(c)}
                          >
                            <FontAwesomeIcon icon={faPen} />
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
    </div>
  );
}
