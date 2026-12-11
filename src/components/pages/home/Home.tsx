import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faArrowsRotate,
  faBolt,
  faCreditCard,
  faRibbon,
  faTicket,
} from "@fortawesome/free-solid-svg-icons";
import "./homestyle.css";
import { GameListcard } from "../../GameListcard";
import { PromotionCard } from "../../PromotionBannerCard";
import { NewsCard } from "../../NewsCard";
import "../news/newsstyle.css";
import { useHomeData } from "../../../hooks/useHomeData";
import { useNewsData } from "../../../hooks/useNewsData";
import { PublisherCard } from "../../PublisherCard";
import { useVoucher } from "../../../hooks/useVoucher";
function Home() {
  const { categoryGames, setGamesFilter, filter, publisher } = useHomeData();
  const getGenre = (categoryID: any) =>
    (categoryGames as any[]).find(
      (c: any) => Number(c.id) === Number(categoryID),
    )?.name ?? "";
  const { voucher } = useVoucher();
  const { news } = useNewsData();

  return (
    <div className="container py-2">
      <div className="row g-3 mb-3 mt-3">
        <div className="col-12">
          <div
            id="carouselExampleControls"
            className="carousel slide"
            data-bs-ride="carousel"
            data-bs-interval="2000"
            data-bs-wrap="true"
          >
            <div className="carousel-indicators">
              <button
                type="button"
                data-bs-target="#carouselExampleControls"
                data-bs-slide-to="0"
                className="active"
                aria-current="true"
                aria-label="Slide 1"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleControls"
                data-bs-slide-to="1"
                aria-label="Slide 2"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleControls"
                data-bs-slide-to="2"
                aria-label="Slide 3"
              ></button>
            </div>
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img
                  src="https://images.gog-statics.com/1b6963d25e96ca334bd3a2f85cb2899c252403b63d84e65835427d4df4ddb86a_ggvgl_2x.jpg"
                  className="d-block w-100"
                  alt="game"
                />
              </div>
              <div className="carousel-item">
                <img
                  src="https://images.gog-statics.com/b6f1a88d2ea8cb900d67390c96023afb6bb8e96d6383dd39c405e6918cd83d9b_ggvgl_2x.jpg"
                  className="d-block w-100"
                  alt="game"
                />
              </div>
              <div className="carousel-item">
                <img
                  src="https://images.gog-statics.com/18c6036abe2e41d0e5042ad3959213ec412d3423b52dc22b21e16aca04394024_ggvgl_2x.jpg"
                  className="d-block w-100"
                  alt="game"
                />
              </div>
            </div>
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExampleControls"
              data-bs-slide="prev"
            >
              <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleControls"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </div>
      <div className="row g-3 mb-3 mt-3 features-banner border border-2 border-white">
        <div className="col-6 col-lg-3">
          <div className="feature d-flex justify-content-between align-items-center gap-3 ">
            <FontAwesomeIcon
              icon={faBolt}
              style={{ color: "yellow", fontSize: "30px" }}
            />
            <div>
              <h4 className="text-white ">Giao key nhanh chóng</h4>
              <small className="text-warning">Tự động 24/7</small>
            </div>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div className="feature d-flex justify-content-between align-items-center gap-3">
            <FontAwesomeIcon
              icon={faArrowsRotate}
              style={{ color: "yellow", fontSize: "30px" }}
            />
            <div>
              <h4 className="text-white">Đổi key lỗi</h4>
              <small className="text-warning">
                Hoàn tiền nếu không đổi được
              </small>
            </div>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div className="feature d-flex justify-content-between align-items-center gap-3">
            <FontAwesomeIcon
              icon={faRibbon}
              style={{ color: "yellow", fontSize: "30px" }}
            />
            <div>
              <h4 className="text-white">Tích điểm đổi quà</h4>
              <small className="text-warning">1.000đ = 1 điểm thưởng</small>
            </div>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div className="feature d-flex justify-content-between align-items-center gap-3">
            <FontAwesomeIcon
              icon={faCreditCard}
              style={{ color: "yellow", fontSize: "30px" }}
            />
            <div>
              <h4 className="text-white">Thanh toán linh hoạt</h4>
              <small className="text-warning">
                MoMo, VNPay, thẻ, chuyển khoản
              </small>
            </div>
          </div>
        </div>
      </div>
      <div className="row g-3 mb-3 mt-3 promotion-banner">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 text-white">
          <div className="d-flex justify-content-between align-items-center gap-3">
            <span>
              <FontAwesomeIcon
                icon={faTicket}
                style={{ fontSize: "30px", color: "yellow" }}
              />
            </span>
            <div>
              <h4>DANH SÁCH VOUCHER GAME</h4>
              <small className="text-warning  fw-semibold">
                Danh sách các chương trình khuyến mãi
              </small>
            </div>
          </div>
          <Link to={"khuyen-mai"} className="text-warning fw-bold">
            Xem tất cả <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </div>
        <div className="row row-cols-2 row-cols-lg-4 g-3 ">
          {voucher.slice(0, 4).map((v: any) => (
            <div className="card-inpages">
              <PromotionCard key={v.id} promotion={v} />
            </div>
          ))}
        </div>
      </div>
      <div className="row g-3 mb-3 mt-3 panel-games ">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 text-white">
          <h4>Tất cả các game</h4>
          <div className="d-flex flex-wrap gap-3 ">
            <button
              className="btn btn-primary"
              onClick={() => setGamesFilter(null)}
            >
              Tất cả
            </button>
            {categoryGames.map((c: any) => (
              <button
                key={c.id}
                className="btn btn-primary"
                onClick={() => setGamesFilter(c.id ?? null)}
              >
                {c.name}
              </button>
            ))}
          </div>
          <Link to={"/game"}>
            Xem tất cả <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </div>
        <div className="row row-cols-2  row-cols-md-2 row-cols-xl-4 g-4 ">
          {filter.slice(0, 4).map((game: any) => (
            <div className="col card-inpages" key={game.id}>
              <GameListcard game={game} genre={getGenre(game.categoryID)} />
            </div>
          ))}
        </div>
      </div>
      <div className="row g-3 mb-3 mt-3 panel-news">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 text-white">
          <h4>Xem tin tức</h4>
          <Link to={"/tin-tuc"}>
            Xem tất cả <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </div>
        <div className="row row-cols-1 row-cols-md-2 row-cols-xl-4 g-4">
          {[...news]
            .sort((a: any, b: any) => b.date.localeCompare(a.date))
            .slice(0, 4)
            .map((n: any) => (
              <div className="col" key={n.id}>
                <NewsCard news={n} />
              </div>
            ))}
        </div>
      </div>
      <div className="row g-3 mb-3 mt-3 publisher-games">
        <div className="text-white">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4>Nhà phát hành game</h4>
          </div>
          <div className="row row-cols-4 g-2 gap-2 justify-content-between">
            <div className="carousel-publisher">
              <div className="track d-flex flex-column align-items-center">
                <div className="group d-flex flex-column align-items-center">
                  {publisher.map((pub: any) => (
                    <PublisherCard key={pub.id} publisher={pub} />
                  ))}
                </div>
                <div
                  className="group d-flex flex-column align-items-center"
                  aria-hidden="true"
                >
                  {publisher.map((pub: any) => (
                    <PublisherCard key={pub.id} publisher={pub} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Home;
