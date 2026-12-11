import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faTrash } from "@fortawesome/free-solid-svg-icons";

export function CommentList({
  comments,
  loading,
  onDelete,
}: {
  comments: any[];
  loading: boolean;
  onDelete: (comment: any) => void;
}) {
  const [keyword, setKeyword] = useState("");
  const [star, setStar] = useState("all");

  const result = comments
    .filter(
      (c: any) =>
        c.userName.toLowerCase().includes(keyword.toLowerCase()) ||
        c.content.toLowerCase().includes(keyword.toLowerCase()),
    )
    .filter((c: any) => star === "all" || String(c.rating) === star)
    .sort((a: any, b: any) => b.date.localeCompare(a.date));

  return (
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

      {loading && <p className="text-secondary">Đang tải dữ liệu...</p>}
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
            <span className="small">
              {[1, 2, 3, 4, 5].map((i) => (
                <FontAwesomeIcon
                  key={i}
                  icon={faStar}
                  className={i <= c.rating ? "text-warning" : "text-secondary"}
                />
              ))}
            </span>
            <p className="mb-0 mt-1">{c.content}</p>
          </div>
          <div>
            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={() => onDelete(c)}
            >
              <FontAwesomeIcon icon={faTrash} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
