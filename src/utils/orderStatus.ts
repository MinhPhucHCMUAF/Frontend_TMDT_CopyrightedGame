import type { OrderStatus } from "../types/index.ts";

export const orderStatusMeta: Record<OrderStatus, { label: string; badge: string }> = {
  processing: { label: "Đang xử lý", badge: "text-bg-warning" },
  completed: { label: "Hoàn thành", badge: "text-bg-success" },
  cancelled: { label: "Đã hủy", badge: "text-bg-secondary" },
};

export const cancelReasons = [
  "Đặt nhầm sản phẩm",
  "Muốn thay đổi sản phẩm / số lượng",
  "Tìm được giá tốt hơn",
  "Không còn nhu cầu mua",
  "Lý do khác",
];
