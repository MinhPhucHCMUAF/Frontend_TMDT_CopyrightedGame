import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEye,
  faPen,
  faPlus,
  faStar,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { API_URL } from "../../../api/api";
import { useGameAdmin } from "../../../hooks/useGameAdmin";
import { PageHeading } from "./Header";
import { GameForm } from "./GameForm";
import { ConfirmDialog } from "./ConfirmDialog";
import "./dashboardstyle.css";
import "./adminstyle.css";

export function GameAdmin() {
  const { games, categories, publishers, loading, loadGames } = useGameAdmin();
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("all");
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
    loadGames();
  };

  const handleDelete = async () => {
    setRemoving(true);
    try {
      await fetch(`${API_URL}/product-game/${deleting.id}`, {
        method: "DELETE",
      });
      setDeleting(null);
      loadGames();
    } catch (err) {
      console.log(err);
    }
    setRemoving(false);
  };

  const categoryName = (game: any) => {
    const found = categories.find(
      (c: any) => String(c.id) === String(game.categoryID),
    );
    return found ? found.name : "Chưa phân loại";
  };

  const publisherName = (game: any) => {
    const found = publishers.find(
      (p: any) => String(p.id) === String(game.publisherID),
    );
    return found ? found.name : "Không rõ";
  };

  const avgRating = (game: any) => {
    if (!game.rating || game.rating.length === 0) {
      return 0;
    }
    let total = 0;
    game.rating.forEach((r: number) => {
      total += Number(r);
    });
    return total / game.rating.length;
  };

  let totalPrice = 0;
  games.forEach((g: any) => {
    totalPrice += Number(g.price);
  });
  const avgPrice = games.length > 0 ? Math.round(totalPrice / games.length) : 0;

  const result = games
    .filter((g: any) => g.title.toLowerCase().includes(keyword.toLowerCase()))
    .filter((g: any) => category === "all" || String(g.categoryID) === category)
    .sort((a: any, b: any) => {
      if (sort === "priceAsc") {
        return a.price - b.price;
      }
      if (sort === "priceDesc") {
        return b.price - a.price;
      }
      if (sort === "rating") {
        return avgRating(b) - avgRating(a);
      }
      return b.date.localeCompare(a.date);
    });

  return (
    <div className="d-flex flex-column text-white">
      <PageHeading page="Quản lý sản phẩm game" />
      <div className="container p-2 text-white">
        <div className="text-info">
          <h5>TỔNG QUAN SẢN PHẨM</h5>
        </div>
        <div className="container mt-2">
          <div className="row g-3">
            <div className="col-12 col-lg-4">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Tổng sản phẩm game</div>
                <div className="fs-4">{games.length}</div>
              </div>
            </div>
            <div className="col-12 col-lg-4">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Số thể loại</div>
                <div className="fs-4">{categories.length}</div>
              </div>
            </div>
            <div className="col-12 col-lg-4">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Giá trung bình</div>
                <div className="fs-4">
                  {avgPrice.toLocaleString("vi-VN")} VNĐ
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container p-2 text-white">
        <div className="text-info">
          <h5>DANH SÁCH SẢN PHẨM GAME</h5>
          <span className="text-secondary small">
            Đang hiển thị: <strong>{result.length}</strong> game
          </span>
        </div>
        <div className="container mt-3">
          <div className="d-flex flex-wrap gap-2 mb-3">
            <input
              type="search"
              className="form-control flex-grow-1 w-auto"
              placeholder="Tìm theo tên game..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <select
              className="form-select w-auto"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">Tất cả thể loại</option>
              {categories.map((c: any) => (
                <option key={c.id} value={String(c.id)}>
                  {c.name}
                </option>
              ))}
            </select>
            <select
              className="form-select w-auto"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="newest">Mới nhất</option>
              <option value="priceAsc">Giá tăng dần</option>
              <option value="priceDesc">Giá giảm dần</option>
              <option value="rating">Đánh giá cao</option>
            </select>
            <button
              type="button"
              className="btn btn-danger text-nowrap"
              onClick={openAdd}
            >
              <FontAwesomeIcon icon={faPlus} /> Thêm game
            </button>
          </div>

          {loading && <p className="text-secondary">Đang tải dữ liệu...</p>}
          {!loading && result.length === 0 && (
            <p className="text-secondary">Không có game phù hợp.</p>
          )}
          {!loading && result.length > 0 && (
            <div className="table-responsive">
              <table className="table table-dark table-hover align-middle">
                <thead>
                  <tr className="text-nowrap">
                    <th>Ảnh</th>
                    <th>Game</th>
                    <th>Thể loại</th>
                    <th>Nhà phát hành</th>
                    <th className="text-end">Giá</th>
                    <th className="text-end">Đánh giá</th>
                    <th className="admin-col-fit">Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {result.map((g: any) => (
                    <tr key={g.id}>
                      <td>
                        <img
                          src={g.image}
                          alt={g.title}
                          className="admin-thumb rounded"
                        />
                      </td>
                      <td>
                        <div className="fw-bold">{g.title}</div>
                        <div className="text-secondary small">
                          Phát hành:{" "}
                          {new Date(g.date).toLocaleDateString("vi-VN")}
                        </div>
                      </td>
                      <td>
                        <span className="badge text-bg-warning">
                          {categoryName(g)}
                        </span>
                      </td>
                      <td className="text-nowrap">{publisherName(g)}</td>
                      <td className="text-end text-nowrap">
                        {Number(g.price).toLocaleString("vi-VN")} VNĐ
                      </td>
                      <td className="text-end text-nowrap">
                        {avgRating(g).toFixed(1)}{" "}
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-warning"
                        />
                      </td>
                      <td>
                        <div className="d-flex gap-1">
                          <Link
                            to={"/game/" + g.id}
                            target="_blank"
                            className="btn btn-sm btn-outline-info"
                            title="Xem trang game"
                          >
                            <FontAwesomeIcon icon={faEye} />
                          </Link>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-warning"
                            title="Sửa game"
                            onClick={() => openEdit(g)}
                          >
                            <FontAwesomeIcon icon={faPen} />
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            title="Xóa game"
                            onClick={() => setDeleting(g)}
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
        <GameForm
          game={editing}
          categories={categories}
          publishers={publishers}
          onClose={() => setShowForm(false)}
          onSaved={handleSaved}
        />
      )}

      {deleting && (
        <ConfirmDialog
          title="Xóa game"
          message={`Bạn chắc chắn muốn xóa game "${deleting.title}"? Game sẽ không còn hiển thị trên cửa hàng.`}
          loading={removing}
          onCancel={() => setDeleting(null)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
}
