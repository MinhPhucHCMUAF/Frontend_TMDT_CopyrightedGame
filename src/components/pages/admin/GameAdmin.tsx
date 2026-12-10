import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEye,
  faGamepad,
  faMoneyBillWave,
  faPen,
  faPlus,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { useGameAdmin } from "../../../hooks/useGameAdmin";
import { PageHeading } from "./Header";
import { GameForm } from "./GameForm";
import "./adminstyle.css";

export function GameAdmin() {
  const { games, categories, publishers, loading, loadGames } = useGameAdmin();
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("newest");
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
    loadGames();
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
  let topGame: any = null;
  games.forEach((g: any) => {
    totalPrice += Number(g.price);
    if (topGame === null || avgRating(g) > avgRating(topGame)) {
      topGame = g;
    }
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
    <div className="d-flex flex-column admin-page">
      <PageHeading page="Quản lý sản phẩm game" />
      <div className="container p-2">
        <div className="row g-3 mb-3">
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
                <FontAwesomeIcon icon={faMoneyBillWave} />
              </div>
              <div>
                <div className="admin-stat-label">Giá trung bình</div>
                <div className="admin-stat-value">
                  {avgPrice.toLocaleString("vi-VN")}đ
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="admin-stat">
              <div className="admin-stat-icon">
                <FontAwesomeIcon icon={faStar} />
              </div>
              <div className="overflow-hidden">
                <div className="admin-stat-label">Đánh giá cao nhất</div>
                <div className="admin-stat-text">
                  {topGame
                    ? `${topGame.title} (${avgRating(topGame).toFixed(1)}★)`
                    : "Chưa có game"}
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
                placeholder="Tìm theo tên game..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
            <select
              className="form-select"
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
              className="form-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="newest">Mới nhất</option>
              <option value="priceAsc">Giá tăng dần</option>
              <option value="priceDesc">Giá giảm dần</option>
              <option value="rating">Đánh giá cao</option>
            </select>
            <span className="admin-count">{result.length} game</span>
            <button type="button" className="btn btn-danger" onClick={openAdd}>
              <FontAwesomeIcon icon={faPlus} /> Thêm game
            </button>
          </div>

          {loading && <div className="admin-empty">Đang tải dữ liệu...</div>}
          {!loading && result.length === 0 && (
            <div className="admin-empty">Không có game phù hợp.</div>
          )}
          {!loading && result.length > 0 && (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Ảnh</th>
                    <th>Game</th>
                    <th>Thể loại</th>
                    <th>Nhà phát hành</th>
                    <th className="text-end">Giá</th>
                    <th className="text-end">Đánh giá</th>
                    <th>Phát hành</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {result.map((g: any) => (
                    <tr key={g.id}>
                      <td>
                        <img
                          src={g.image}
                          alt={g.title}
                          className="admin-thumb"
                        />
                      </td>
                      <td>
                        <div className="admin-title">{g.title}</div>
                        <div className="admin-sub">{g.summary}</div>
                      </td>
                      <td>
                        <span className="admin-badge">{categoryName(g)}</span>
                      </td>
                      <td className="text-nowrap">{publisherName(g)}</td>
                      <td className="text-end text-nowrap">
                        {Number(g.price).toLocaleString("vi-VN")}đ
                      </td>
                      <td className="text-end text-nowrap">
                        {avgRating(g).toFixed(1)}{" "}
                        <FontAwesomeIcon icon={faStar} className="admin-star" />
                      </td>
                      <td className="text-nowrap">
                        {new Date(g.date).toLocaleDateString("vi-VN")}
                      </td>
                      <td>
                        <div className="admin-actions">
                          <Link
                            to={"/game/" + g.id}
                            target="_blank"
                            className="admin-btn-icon"
                            title="Xem trang game"
                          >
                            <FontAwesomeIcon icon={faEye} />
                          </Link>
                          <button
                            type="button"
                            className="admin-btn-icon"
                            title="Sửa game"
                            onClick={() => openEdit(g)}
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
        <GameForm
          game={editing}
          categories={categories}
          publishers={publishers}
          onClose={() => setShowForm(false)}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
}
