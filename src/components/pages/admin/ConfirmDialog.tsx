export function ConfirmDialog({
  title,
  message,
  loading,
  onCancel,
  onConfirm,
}: {
  title: string;
  message: string;
  loading: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="admin-modal-backdrop">
      <div className="admin-modal admin-modal-sm">
        <div className="admin-modal-header">
          <h5 className="mb-0">{title}</h5>
        </div>
        <div className="admin-modal-body">
          <p className="mb-0">{message}</p>
        </div>
        <div className="admin-modal-footer">
          <button
            type="button"
            className="btn btn-outline-light"
            onClick={onCancel}
          >
            Hủy
          </button>
          <button
            type="button"
            className="btn btn-danger"
            disabled={loading}
            onClick={onConfirm}
          >
            {loading ? "Đang xóa..." : "Xóa"}
          </button>
        </div>
      </div>
    </div>
  );
}
