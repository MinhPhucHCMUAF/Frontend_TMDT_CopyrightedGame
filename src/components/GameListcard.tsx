import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBookmark,
  faCartShopping,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
export function GameListcard({ game }: { game: any }) {
  const avgRating =
    game.rating.length <= 0
      ? 0
      : game.rating.reduce((sum: number, num: number) => sum + num, 0) /
        game.rating.length;
  return (
    <div className="card lst-games d-flex flex-column bg-dark text-white h-100">
      <Link
        to={`/game/${game.id}`}
        className="game-link text-decoration-none text-white"
      >
        <img src={game.image} className="card-img-top" alt={game.title} />
        <div className="card-body text-center">
          <h5 className="card-title">{game.title}</h5>

          <p className="game-price fw-bold mb-2">
            {game.price.toLocaleString("vi-VN")} VNĐ
          </p>

          <p className="card-text game-description">{game.summary}</p>
        </div>
      </Link>
      <div className="d-flex justify-content-between align-items-center mt-auto px-3 pb-3">
        <span>
          {Array.from({ length: Math.floor(avgRating) }, (_, index) => (
            <FontAwesomeIcon
              key={index}
              icon={faStar}
              style={{ color: "rgb(255, 212, 59)" }}
            />
          ))}
          <strong> ({avgRating.toFixed(1)})</strong>
        </span>
        <small>
          <FontAwesomeIcon
            icon={faBookmark}
            style={{ fontSize: "20px", cursor: "pointer" }}
          />
        </small>
      </div>
      <div className="text-center">
        <button className="btn btn-danger">
          <FontAwesomeIcon icon={faCartShopping} />
          <span className="ms-2">THÊM GIỎ HÀNG</span>
        </button>
      </div>
    </div>
  );
}
