import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useVoucherAdmin } from "../../../hooks/useVoucherAdmin";
import { API_URL } from "../../../api/api";
import { PageHeading } from "./Header";
import { VoucherForm } from "./VoucherForm";
import { ConfirmDialog } from "./ConfirmDialog";
import "./dashboardstyle.css";
import "./adminstyle.css";

const statusText: any = {
  active: "Còn hiệu lực",
  upcoming: "Sắp diễn ra",
  expired: "Hết hạn",
};

const statusColor: any = {
  active: "text-bg-success",
  upcoming: "text-bg-info",
  expired: "text-bg-secondary",
};

function statusOf(voucher: any) {
  const now = new Date();
  if (now < new Date(voucher.createdAt)) {
    return "upcoming";
  }
  if (now > new Date(voucher.expiredAt + "T23:59:59")) {
    return "expired";
  }
  return "active";
}

export function VoucherAdmin() {
  const { vouchers, loading, loadVouchers } = useVoucherAdmin();
  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("newest");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [deleting, setDeleting] = useState<any>(null);
  const [removing, setRemoving] = useState(false);

  const openAdd = () => {
    setEditing(null);
    setShowForm(true);
  };

  const openEdit = (item: any) => {
    setEditing(item);
    setShowForm(true);
  };

  const handleSaved = () => {
    setShowForm(false);
    loadVouchers();
  };

  const handleDelete = async () => {
    setRemoving(true);
    try {
      await fetch(`${API_URL}/vouchers/${deleting.id}`, { method: "DELETE" });
      setDeleting(null);
      loadVouchers();
    } catch (err) {
      console.log(err);
    }
    setRemoving(false);
  };

  let activeCount = 0;
  let expiredCount = 0;
  vouchers.forEach((v: any) => {
    if (statusOf(v) === "active") {
      activeCount++;
    }
    if (statusOf(v) === "expired") {
      expiredCount++;
    }
  });

  const result = vouchers
    .filter(
      (v: any) =>
        v.voucherName.toLowerCase().includes(keyword.toLowerCase()) ||
        v.voucherCode.toLowerCase().includes(keyword.toLowerCase()),
    )
    .filter((v: any) => status === "all" || statusOf(v) === status)
    .sort((a: any, b: any) => {
      if (sort === "discount") {
        return b.discountAmount - a.discountAmount;
      }
      if (sort === "expired") {
        return a.expiredAt.localeCompare(b.expiredAt);
      }
      return b.createdAt.localeCompare(a.createdAt);
    });

  return (
    <div className="d-flex flex-column text-white">
      <PageHeading page="Quản lý Voucher" />
      <div className="container p-2 text-white">
        <div className="text-info">
          <h5>TỔNG QUAN VOUCHER</h5>
        </div>
        <div className="container mt-2">
          <div className="row g-3">
            <div className="col-12 col-lg-4">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Tổng voucher</div>
                <div className="fs-4">{vouchers.length}</div>
              </div>
            </div>
            <div className="col-12 col-lg-4">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Còn hiệu lực</div>
                <div className="fs-4">{activeCount}</div>
              </div>
            </div>
            <div className="col-12 col-lg-4">
              <div className="dashboard-items d-flex flex-column align-items-center rounded-3">
                <div className="fw-bold">Đã hết hạn</div>
                <div className="fs-4">{expiredCount}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container p-2 text-white">
        <div className="text-info">
          <h5>DANH SÁCH VOUCHER</h5>
          <span className="text-secondary small">
            Đang hiển thị: <strong>{result.length}</strong> voucher
          </span>
        </div>
        <div className="container mt-3">
          <div className="d-flex flex-wrap gap-2 mb-3">
            <input
              type="search"
              className="form-control flex-grow-1 w-auto"
              placeholder="Tìm theo tên hoặc mã voucher..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <select
              className="form-select w-auto"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="active">Còn hiệu lực</option>
              <option value="upcoming">Sắp diễn ra</option>
              <option value="expired">Hết hạn</option>
            </select>
            <select
              className="form-select w-auto"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="newest">Mới tạo</option>
              <option value="discount">Giảm nhiều</option>
              <option value="expired">Sắp hết hạn</option>
            </select>
            <button
              type="button"
              className="btn btn-danger text-nowrap"
              onClick={openAdd}
            >
              <FontAwesomeIcon icon={faPlus} /> Thêm voucher
            </button>
          </div>

          {loading && <p className="text-secondary">Đang tải dữ liệu...</p>}
          {!loading && result.length === 0 && (
            <p className="text-secondary">Không có voucher phù hợp.</p>
          )}
          {!loading && result.length > 0 && (
            <div className="table-responsive">
              <table className="table table-dark table-hover align-middle">
                <thead>
                  <tr className="text-nowrap">
                    <th className="admin-col-fit">STT</th>
                    <th>Mã voucher</th>
                    <th>Tên voucher</th>
                    <th className="text-end">Mức giảm</th>
                    <th>Thời gian áp dụng</th>
                    <th>Trạng thái</th>
                    <th className="admin-col-fit">Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {result.map((v: any, index: number) => (
                    <tr key={v.id}>
                      <td>{index + 1}</td>
                      <td>
                        <span className="badge text-bg-warning">
                          {v.voucherCode}
                        </span>
                      </td>
                      <td className="fw-bold">{v.voucherName}</td>
                      <td className="text-end text-nowrap">
                        {Number(v.discountAmount).toLocaleString("vi-VN")} VNĐ
                      </td>
                      <td className="text-nowrap">
                        {new Date(v.createdAt).toLocaleDateString("vi-VN")} -{" "}
                        {new Date(v.expiredAt).toLocaleDateString("vi-VN")}
                      </td>
                      <td>
                        <span className={"badge " + statusColor[statusOf(v)]}>
                          {statusText[statusOf(v)]}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex gap-1">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-warning"
                            title="Sửa voucher"
                            onClick={() => openEdit(v)}
                          >
                            <FontAwesomeIcon icon={faPen} />
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            title="Xóa voucher"
                            onClick={() => setDeleting(v)}
                          >
                            <FontAwesomeIcon icon={faTrash} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showForm && (
        <VoucherForm
          voucher={editing}
          vouchers={vouchers}
          onClose={() => setShowForm(false)}
          onSaved={handleSaved}
        />
      )}

      {deleting && (
        <ConfirmDialog
          title="Xóa voucher"
          message={`Bạn chắc chắn muốn xóa voucher "${deleting.voucherCode}"? Khách hàng sẽ không dùng được mã này nữa.`}
          loading={removing}
          onCancel={() => setDeleting(null)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
}
