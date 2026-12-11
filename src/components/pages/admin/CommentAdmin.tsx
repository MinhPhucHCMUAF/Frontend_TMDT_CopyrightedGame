import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { useCommentAdmin } from "../../../hooks/useCommentAdmin";
import { PageHeading } from "./Header";
import "./dashboardstyle.css";
import "./adminstyle.css";

function Stars({ rating }: { rating: number }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <FontAwesomeIcon
        key={i}
        icon={faStar}
        className={i <= rating ? "text-warning" : "text-secondary"}
      />,
    );
  }
  return <span className="small">{stars}</span>;
}

export function CommentAdmin() {
  const { comments, loading } = useCommentAdmin();
  const [keyword, setKeyword] = useState("");
  const [star, setStar] = useState("all");

  let total = 0;
  let lowCount = 0;
  comments.forEach((c: any) => {
    total += Number(c.rating);
    if (Number(c.rating) <= 2) {
      lowCount++;
    }
  });
  const average =
    comments.length > 0 ? (total / comments.length).toFixed(1) : "0";

  const result = comments
    .filter(
      (c: any) =>
        c.userName.toLowerCase().includes(keyword.toLowerCase()) ||
        c.content.toLowerCase().includes(keyword.toLowerCase()),
    )
    .filter((c: any) => star === "all" || String(c.rating) === star)
    .sort((a: any, b: any) => b.date.localeCompare(a.date));

  return (
    <div className="d-flex flex-column text-white">
      <PageHeading page="Quản lý bình luận" />
      <div className="container p-2 text-white">
        <div className="text-info">
          <h5>TỔNG QUAN BÌNH LUẬN</h5>
        </div>
        <div className="container mt-2">
          <div className="row g-3">
            <div className="col-12 col-lg-4">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Tổng bình luận</div>
                <div className="fs-4">{comments.length}</div>
              </div>
            </div>
            <div className="col-12 col-lg-4">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Điểm trung bình</div>
                <div className="fs-4">
                  {average}{" "}
                  <FontAwesomeIcon icon={faStar} className="text-warning" />
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-4">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Bình luận 1 - 2 sao</div>
                <div className="fs-4">{lowCount}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container p-2 text-white">
        <div className="container mt-2">
          <div className="row g-3">
            <div className="col-12 col-xl-6">
              <div className="admin-panel rounded-3">
                <div className="text-info">
                  <h5>DANH SÁCH BÌNH LUẬN</h5>
                  <span className="text-secondary small">
                    Đang hiển thị: <strong>{result.length}</strong> bình luận
                  </span>
                </div>
                <div className="d-flex flex-wrap gap-2 my-3">
                  <input
                    type="search"
                    className="form-control flex-grow-1 w-auto"
                    placeholder="Tìm theo người dùng hoặc nội dung..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                  />
                  <select
                    className="form-select w-auto"
                    value={star}
                    onChange={(e) => setStar(e.target.value)}
                  >
                    <option value="all">Tất cả số sao</option>
                    <option value="5">5 sao</option>
                    <option value="4">4 sao</option>
                    <option value="3">3 sao</option>
                    <option value="2">2 sao</option>
                    <option value="1">1 sao</option>
                  </select>
                </div>

                {loading && (
                  <p className="text-secondary">Đang tải dữ liệu...</p>
                )}
                {!loading && result.length === 0 && (
                  <p className="text-secondary">Không có bình luận phù hợp.</p>
                )}
                {result.map((c: any) => (
                  <div key={c.id} className="admin-list-item d-flex gap-3">
                    <img
                      src={c.userAvatar}
                      alt={c.userName}
                      className="admin-avatar rounded-circle"
                    />
                    <div className="flex-grow-1">
                      <div className="d-flex flex-wrap justify-content-between gap-2">
                        <span className="fw-bold">{c.userName}</span>
                        <span className="text-secondary small">
                          {new Date(c.date).toLocaleDateString("vi-VN")}
                        </span>
                      </div>
                      <Stars rating={Number(c.rating)} />
                      <p className="mb-0 mt-1">{c.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
