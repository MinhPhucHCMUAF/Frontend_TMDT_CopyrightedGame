import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useVoucher } from "../../../hooks/useVoucher";
import { PromotionCard } from "../../PromotionBannerCard";
import "./promotionStyles.css";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
function Promotion() {
  const { setSearchPro, searchPro, keywordVoucher } = useVoucher();

  return (
    <div className="container py-2">
      <div className="row g-3 mb-3 mt-3">
        <h1 className="text-white title-lst-game">Danh sách các khuyến mãi</h1>
        <p className="text-white">
          Khám phá những chương trình ưu đãi hấp dẫn, săn ngay các tựa game bản
          quyền yêu thích với mức giá cực tốt và tiết kiệm hơn khi mua sắm tại
          KHO GAME
        </p>
        <div className="news-toolbar">
          <div className="news-search">
            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              className="news-search-icon"
            />
            <input
              type="search"
              value={searchPro}
              onChange={(e) => setSearchPro(e.target.value)}
              className="form-control"
              placeholder="Tìm tên khuyến mãi..."
            />
          </div>
        </div>
        {keywordVoucher.length > 0 ? (
          <div className="row row-cols-2 row-cols-lg-4 g-3">
            {keywordVoucher.map((v: any) => (
              <div className="card-inpages">
                <PromotionCard key={v.id} promotion={v} />
              </div>
            ))}
          </div>
        ) : (
          <div className="d-flex justify-content-center align-items-center p-5">
            <p className="text-secondary fw-bold">Hiện chưa có khuyến mãi</p>
          </div>
        )}
      </div>
    </div>
  );
}
export default Promotion;
