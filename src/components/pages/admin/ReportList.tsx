import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faTrash } from "@fortawesome/free-solid-svg-icons";

export function ReportList({
  reports,
  comments,
  loading,
  onResolve,
  onDelete,
}: {
  reports: any[];
  comments: any[];
  loading: boolean;
  onResolve: (report: any) => void;
  onDelete: (comment: any) => void;
}) {
  const [status, setStatus] = useState("all");

  const result = reports
    .filter((r: any) => status === "all" || r.status === status)
    .sort((a: any, b: any) => b.createdAt.localeCompare(a.createdAt));

  return (
    <div className="admin-panel rounded-3">
      <div className="text-info">
        <h5>DANH SÁCH BÁO CÁO</h5>
        <span className="text-secondary small">
          Đang hiển thị: <strong>{result.length}</strong> báo cáo
        </span>
      </div>
      <div className="d-flex flex-wrap gap-2 my-3">
        <select
          className="form-select w-auto"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="Chờ xử lý">Chờ xử lý</option>
          <option value="Đã xử lý">Đã xử lý</option>
        </select>
      </div>

      {!loading && result.length === 0 && (
        <p className="text-secondary">Không có báo cáo phù hợp.</p>
      )}
      {result.map((r: any) => {
        const comment = comments.find(
          (c: any) => String(c.id) === String(r.commentId),
        );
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
              {r.status === "Chờ xử lý" ? (
                <span className="badge text-bg-warning">{r.status}</span>
              ) : (
                <span className="badge text-bg-success">{r.status}</span>
              )}
            </div>
            <div className="mt-1">
              <span className="text-secondary">Lý do: </span>
              {r.reason}
            </div>
            <div className="admin-quote rounded-2 mt-2">
              {comment ? (
                <>
                  <div className="fw-bold small">{comment.userName}</div>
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
                  onClick={() => onResolve(r)}
                >
                  <FontAwesomeIcon icon={faCheck} /> Đánh dấu đã xử lý
                </button>
                {comment && (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => onDelete(comment)}
                  >
                    <FontAwesomeIcon icon={faTrash} /> Xóa bình luận vi phạm
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
