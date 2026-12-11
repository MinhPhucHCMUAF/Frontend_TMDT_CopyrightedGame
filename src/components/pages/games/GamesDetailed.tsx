import { useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import "./gameStyles.css";
import { useProductData } from "../../../hooks/useProductData";
import { GameListcard } from "../../GameListcard";
import { faBookmark, faStar } from "@fortawesome/free-solid-svg-icons";
import { CommentCard } from "../../CommentCard";
import { useRating } from "../../../hooks/useRating";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { addToCart } from "../../../store/cartSlice";
import { gameToProduct } from "../../../hooks/useAddGameToCart";
function GameDetailed() {
  const { id } = useParams();
  const { getGamebyID, getPublisherName, getCategoryGames, games } =
    useProductData();
  const { rating, ratingOptions } = useRating();
  const [selectedRating, setSelectedRating] =
    useState<string>("Chưa chọn đánh giá");
  const game = getGamebyID(Number(id));
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((s) => s.cart.items);

  const toProduct = () =>
    gameToProduct(game, getCategoryGames(game!.categoryID) ?? "");

  const handleAddToCart = () => {
    dispatch(addToCart({ product: toProduct() }));
    navigate("/cart");
  };

  const handleBuyNow = () => {
    const product = toProduct();
    if (!cartItems.some((i) => i.product.id === product.id)) {
      dispatch(addToCart({ product }));
    }
    navigate("/checkout");
  };
  if (!game) {
    return (
      <div className="container text-white py-5">
        <h3>Không tìm thấy game!</h3>
      </div>
    );
  }
  const avgRating =
    game.rating.length <= 0
      ? 0
      : game.rating.reduce((sum: number, num: number) => sum + num, 0) /
        game.rating.length;
  return (
    <div className="container py-2">
      <div className="row g-4 align-items-center mb-4 mt-3 text-white">
        <div className="col-12 col-lg-7">
          <div className="game-image-wrapper">
            <img src={game.image} className="img-fluid" alt={game.title} />
          </div>
        </div>
        <div className="col-12 col-lg-5 text-white">
          <div className="game-info">
            <h1 className="game-title mb-3">{game.title}</h1>
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className="game-rating fs-5">Đánh giá: </span>
              <div className="text-secondary">
                <span className="ms-2">
                  {Array.from({ length: Math.floor(avgRating) }, (_, index) => (
                    <FontAwesomeIcon
                      key={index}
                      icon={faStar}
                      style={{ color: "rgb(255, 212, 59)" }}
                    />
                  ))}
                </span>
                <strong> ({avgRating.toFixed(1)})</strong>
              </div>
            </div>
            <div className="mb-4">
              <span className="text-secondary small">Giá bán:</span>
              <h2 className="text-danger fw-bold">
                {game.price.toLocaleString("vi-VN")} VNĐ
              </h2>
            </div>
            <hr className="border-secondary" />
            <div className="game-meta">
              <div className="game-meta-item">
                <span>Thể loại</span>
                <strong>{getCategoryGames(game.categoryID)}</strong>
              </div>
              <div className="game-meta-item">
                <span>Nhà phát hành</span>
                <strong>{getPublisherName(game.publisherID)}</strong>
              </div>
              <div className="game-meta-item">
                <span>Ngày phát hành</span>
                <strong>{game.date}</strong>
              </div>
              <div className="game-meta-item">
                <span>Lượt tải</span>
                <strong>{game.download}</strong>
              </div>
            </div>
            <hr className="border-secondary" />
            <div className="mb-4">
              <h5 className="fw-bold mb-2">Giới thiệu game</h5>
              <p className="text-secondary game-summary">{game.summary}</p>
            </div>
            <div className="d-flex flex-row align-items-center gap-3">
              <button
                type="button"
                className="btn btn-cart"
                onClick={handleAddToCart}
              >
                Thêm vào giỏ hàng
              </button>
              <button
                type="button"
                className="btn btn-buy"
                onClick={handleBuyNow}
              >
                Mua ngay
              </button>
              <FontAwesomeIcon
                icon={faBookmark}
                style={{ fontSize: "30px", cursor: "pointer" }}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="detail-tabs mb-3 mt-3">
        <ul className="nav nav-tabs">
          <li className="nav-item">
            <button
              className="nav-link active"
              data-bs-toggle="tab"
              data-bs-target="#description"
              type="button"
              role="tab"
            >
              Mô tả chi tiết
            </button>
          </li>
          <li className="nav-item">
            <button
              className="nav-link"
              data-bs-toggle="tab"
              data-bs-target="#information"
              type="button"
              role="tab"
            >
              Cấu hình tối thiểu
            </button>
          </li>
          <li className="nav-item">
            <button
              className="nav-link"
              data-bs-toggle="tab"
              data-bs-target="#reviews"
              type="button"
              role="tab"
            >
              Đánh giá từ khách hàng ({rating.length})
            </button>
          </li>
        </ul>
        <div className="tab-content text-white mt-3" id="myTabContent">
          <div
            className="tab-pane fade show active"
            id="description"
            role="tabpanel"
          >
            <p className="mb-2 mt-2 m-3 lh-lg">{game.detail}</p>
          </div>
          <div className="tab-pane fade mt-3" id="information" role="tabpanel">
            <div className="mb-2 mt-2 m-3">
              <p>
                <strong>Hệ điều hành:</strong> {game.os}
              </p>
              <p>
                <strong>CPU:</strong> {game.cpu}
              </p>
              <p>
                <strong>RAM:</strong> {game.ram}
              </p>
              <p>
                <strong>Dung lượng lưu trữ: </strong> {game.storage}
              </p>
              <p>
                <strong>GPU: </strong> {game.gpu}
              </p>
            </div>
          </div>
          <div className="tab-pane fade" id="reviews" role="tabpanel">
            <div className="mb-2 mt-2 m-3">
              <h5>Bình luận người dùng:</h5>
              <div className="d-flex flex-column">
                <div className="post-comment mb-3 p-3">
                  <div className="row g-3 align-items-center">
                    <div className="col-auto">
                      <img
                        src="https://i.pravatar.cc/400?img=4"
                        alt="Avatar"
                        className="avatar-comment"
                      />
                    </div>
                    <div className="col">
                      <div className="d-flex align-items-center mb-2">
                        <div>
                          <p className="fw-bold fst-italic text-warning">
                            Đánh giá chất lượng game:
                          </p>
                        </div>
                        <div className="dropdown mb-3 ms-3">
                          <button
                            className="btn btn-secondary dropdown-toggle"
                            type="button"
                            id="dropdownMenuButton2"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            {selectedRating}
                          </button>
                          <ul
                            className="dropdown-menu dropdown-menu-dark"
                            aria-labelledby="dropdownMenuButton2"
                          >
                            {ratingOptions.map((opt: any) => (
                              <li key={opt.value}>
                                <button
                                  className="dropdown-item"
                                  onClick={() =>
                                    setSelectedRating(
                                      `${opt.value} - ${opt.label}`,
                                    )
                                  }
                                >
                                  {opt.value} - {opt.label}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <textarea
                        className="form-control"
                        placeholder="Viết đánh giá của bạn tại đây..."
                        rows={3}
                      />
                    </div>
                    <div className="d-flex gap-3 justify-content-end">
                      <button className="btn btn-primary fw-bold">
                        Đăng bài
                      </button>
                      <button className="btn btn-danger fw-bold">Huỷ</button>
                    </div>
                  </div>
                </div>
                {rating.map((rating: any) => (
                  <CommentCard key={rating.id} comment={rating} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mb-3 mt-3 text-white">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="fw-bold fs-2 mb-0 ">Có thể bạn cũng thích</h2>
          <a href="/game" className="btn btn-outline-light btn-sm">
            Xem thêm
          </a>
        </div>
        <div className="row g-4">
          {games
            .filter((g: any) => Number(g.id) !== Number(id))
            .slice(0, 3)
            .map((g: any) => (
              <div className="col-12 col-sm-6 col-lg-4" key={g.id}>
                <GameListcard
                  game={g}
                  genre={getCategoryGames(g.categoryID) ?? ""}
                />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
export default GameDetailed;
