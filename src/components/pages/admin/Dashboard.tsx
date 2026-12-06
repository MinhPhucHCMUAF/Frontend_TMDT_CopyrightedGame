import "./dashboardstyle.css";
import { useHomeData } from "../../../hooks/useHomeData";
import { useNewsData } from "../../../hooks/useNewsData";
import { useVoucher } from "../../../hooks/useVoucher";
import { GameChart } from "../../GameChart";
import { RatingChart } from "../../RatingChart";
import DataTable, { Column } from "datatables.net-react";
import DtCore from "datatables.net-dt";
import "datatables.net-dt/css";
DataTable.use(DtCore);

export function Dashboard() {
  const { games, categoryGames } = useHomeData();
  const { news } = useNewsData();
  const v = useVoucher();
  const ddmmyyyy = new Date().toLocaleDateString("vi-VN");
  return (
    <div className="d-flex flex-column text-white">
      <div className="container ">
        <div className="row align-items-center">
          <div className="col-12 col-md-6 ">
            <div className="d-flex flex-column">
              <h2 className="mb-0 text-danger fw-bold">KHO GAME ADMIN</h2>
              <span className="text-secondary">
                <span>&#47;</span> Thống kê
              </span>
            </div>
          </div>
          <div className="col-12 col-md-6 d-flex justify-content-md-end">
            <div className="d-flex align-items-center">
              <small className="mb-0 text-success fw-bold">
                Ngày hôm nay: {ddmmyyyy}
              </small>
            </div>
          </div>
        </div>
      </div>
      <hr style={{ border: "none", height: "3px", backgroundColor: "white" }} />
      <div className="container p-2 text-white">
        <div className="text-info">
          <h5>THỐNG KÊ TỔNG QUAN HỆ THỐNG</h5>
        </div>
        <div className="container mt-2">
          <div className="row g-3">
            <div className="col-12 col-lg-6">
              <div className="dashboard-items  d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Tổng sản phẩm game</div>
                <div className="fs-4">{games?.length || 0} </div>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Tổng bài viết</div>
                <div className="fs-4">{news?.length || 0}</div>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Tổng lượt xem tin</div>
                <div className="fs-4">
                  {news.reduce(
                    (total: number, index: any) => total + index.views,
                    0,
                  )}
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Tổng phiếu voucher</div>
                <div className="fs-4">{v?.length || 0}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container p-2 text-white">
        <div className="text-info">
          <h5>THỐNG KÊ SỐ GAME THEO THỂ LOẠI</h5>
          <span className="text-secondary small">
            Tổng số thể loại game: <strong>{categoryGames.length || 0}</strong>
          </span>
        </div>
        <div className="dashboard-category container mt-2">
          <GameChart games={games} categories={categoryGames} />
        </div>
      </div>
      <div className="container p-2 text-white">
        <div className="text-info">
          <h5>THỐNG KÊ ĐIỂM ĐÁNH GIÁ TRUNG BÌNH</h5>
          <span className="text-secondary small">
            Thang 5 sao, theo từng game
          </span>
        </div>
        <div className="dashboard-category container mt-2">
          <RatingChart games={games} />
        </div>
      </div>
    </div>
  );
}
