import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { useCommentAdmin } from "../../../hooks/useCommentAdmin";
import { API_URL } from "../../../api/api";
import { PageHeading } from "./Header";
import { ConfirmDialog } from "./ConfirmDialog";
import { CommentList } from "./CommentList";
import { ReportList } from "./ReportList";
import "./dashboardstyle.css";
import "./adminstyle.css";

export function CommentAdmin() {
  const { comments, reports, loading, loadComments } = useCommentAdmin();
  const [deleting, setDeleting] = useState<any>(null);
  const [removing, setRemoving] = useState(false);

  const resolveReport = async (id: any) => {
    await fetch(`${API_URL}/reports/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "Đã xử lý" }),
    });
  };

  const handleResolve = async (report: any) => {
    try {
      await resolveReport(report.id);
      loadComments();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async () => {
    setRemoving(true);
    try {
      for (const r of reports) {
        if (
          String(r.commentId) === String(deleting.id) &&
          r.status === "Chờ xử lý"
        ) {
          await resolveReport(r.id);
        }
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
  let average = "0";
  if (comments.length > 0) {
    average = (total / comments.length).toFixed(1);
  }

  let pendingCount = 0;
  reports.forEach((r: any) => {
    if (r.status === "Chờ xử lý") {
      pendingCount++;
    }
  });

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
              <CommentList
                comments={comments}
                loading={loading}
                onDelete={setDeleting}
              />
            </div>
            <div className="col-12 col-xl-6">
              <ReportList
                reports={reports}
                comments={comments}
                loading={loading}
                onResolve={handleResolve}
                onDelete={setDeleting}
              />
            </div>
          </div>
        </div>
      </div>

      {deleting && (
        <ConfirmDialog
          title="Xóa bình luận"
          message={`Bạn chắc chắn muốn xóa bình luận của "${deleting.userName}"? Các báo cáo về bình luận này cũng sẽ chuyển sang Đã xử lý.`}
          loading={removing}
          onCancel={() => setDeleting(null)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
}
