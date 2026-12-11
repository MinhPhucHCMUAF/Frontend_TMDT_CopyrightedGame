import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faStar, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useCommentAdmin } from "../../../hooks/useCommentAdmin";
import { API_URL } from "../../../api/api";
import { PageHeading } from "./Header";
import { ConfirmDialog } from "./ConfirmDialog";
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
  const { comments, reports, loading, loadComments } = useCommentAdmin();
  const [keyword, setKeyword] = useState("");
  const [star, setStar] = useState("all");
  const [reportStatus, setReportStatus] = useState("all");
  const [deleting, setDeleting] = useState<any>(null);
  const [removing, setRemoving] = useState(false);

  const markResolved = async (reportId: any) => {
    await fetch(`${API_URL}/reports/${reportId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "Đã xử lý" }),
    });
  };

  const handleResolve = async (report: any) => {
    try {
      await markResolved(report.id);
      loadComments();
    } catch (err) {
      console.log(err);
    }
  };

  const pendingOf = (comment: any) =>
    reports.filter(
      (r: any) =>
        String(r.commentId) === String(comment.id) && r.status === "Chờ xử lý",
    );

  const handleDelete = async () => {
    setRemoving(true);
    try {
      const pending = pendingOf(deleting);
      for (const r of pending) {
        await markResolved(r.id);
      }
      await fetch(`${API_URL}/comments/${deleting.id}`, { method: "DELETE" });
      setDeleting(null);
      loadComments();
    } catch (err) {
      console.log(err);
    }
    setRemoving(false);
  };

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

  let pendingCount = 0;
  reports.forEach((r: any) => {
    if (r.status === "Chờ xử lý") {
      pendingCount++;
    }
  });

  const reportResult = reports
    .filter((r: any) => reportStatus === "all" || r.status === reportStatus)
    .sort((a: any, b: any) => b.createdAt.localeCompare(a.createdAt));

  const findComment = (commentId: any) =>
    comments.find((c: any) => String(c.id) === String(commentId));

  return (
    <div className="d-flex flex-column text-white">
      <PageHeading page="Quản lý bình luận" />
      <div className="container p-2 text-white">
        <div className="text-info">
          <h5>TỔNG QUAN BÌNH LUẬN</h5>
        </div>
        <div className="container mt-2">
          <div className="row g-3">
            <div className="col-12 col-md-6 col-lg-3">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Tổng bình luận</div>
                <div className="fs-4">{comments.length}</div>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-3">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Điểm trung bình</div>
                <div className="fs-4">
                  {average}{" "}
                  <FontAwesomeIcon icon={faStar} className="text-warning" />
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-3">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Bình luận 1 - 2 sao</div>
                <div className="fs-4">{lowCount}</div>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-3">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Báo cáo chờ xử lý</div>
                <div className="fs-4">{pendingCount}</div>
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
                    <div>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        title="Xóa bình luận"
                        onClick={() => setDeleting(c)}
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-12 col-xl-6">
              <div className="admin-panel rounded-3">
                <div className="text-info">
                  <h5>DANH SÁCH BÁO CÁO</h5>
                  <span className="text-secondary small">
                    Đang hiển thị: <strong>{reportResult.length}</strong> báo
                    cáo
                  </span>
                </div>
                <div className="d-flex flex-wrap gap-2 my-3">
                  <select
                    className="form-select w-auto"
                    value={reportStatus}
                    onChange={(e) => setReportStatus(e.target.value)}
                  >
                    <option value="all">Tất cả trạng thái</option>
                    <option value="Chờ xử lý">Chờ xử lý</option>
                    <option value="Đã xử lý">Đã xử lý</option>
                  </select>
                </div>

                {!loading && reportResult.length === 0 && (
                  <p className="text-secondary">Không có báo cáo phù hợp.</p>
                )}
                {reportResult.map((r: any) => {
                  const comment = findComment(r.commentId);
                  return (
                    <div key={r.id} className="admin-list-item">
                      <div className="d-flex flex-wrap justify-content-between gap-2">
                        <span>
                          <span className="fw-bold">{r.reporterName}</span>{" "}
                          <span className="text-secondary small">
                            báo cáo ngày{" "}
                            {new Date(r.createdAt).toLocaleDateString("vi-VN")}
                          </span>
                        </span>
                        <span
                          className={
                            "badge " +
                            (r.status === "Chờ xử lý"
                              ? "text-bg-warning"
                              : "text-bg-success")
                          }
                        >
                          {r.status}
                        </span>
                      </div>
                      <div className="mt-1">
                        <span className="text-secondary">Lý do: </span>
                        {r.reason}
                      </div>
                      <div className="admin-quote rounded-2 mt-2">
                        {comment ? (
                          <>
                            <div className="fw-bold small">
                              {comment.userName}
                            </div>
                            <div className="small">{comment.content}</div>
                          </>
                        ) : (
                          <div className="small text-secondary fst-italic">
                            Bình luận đã bị xóa
                          </div>
                        )}
                      </div>
                      {r.status === "Chờ xử lý" && (
                        <div className="d-flex flex-wrap gap-2 mt-2">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-success"
                            onClick={() => handleResolve(r)}
                          >
                            <FontAwesomeIcon icon={faCheck} /> Đánh dấu đã xử lý
                          </button>
                          {comment && (
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => setDeleting(comment)}
                            >
                              <FontAwesomeIcon icon={faTrash} /> Xóa bình luận
                              vi phạm
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {deleting && (
        <ConfirmDialog
          title="Xóa bình luận"
          message={
            `Bạn chắc chắn muốn xóa bình luận của "${deleting.userName}"? Bình luận sẽ không còn hiển thị với khách hàng.` +
            (pendingOf(deleting).length > 0
              ? ` ${pendingOf(deleting).length} báo cáo về bình luận này sẽ chuyển sang Đã xử lý.`
              : "")
          }
          loading={removing}
          onCancel={() => setDeleting(null)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
}
