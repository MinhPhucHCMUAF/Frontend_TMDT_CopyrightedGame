import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Order } from "../types/index.ts";
import { KEYS, loadJSON } from "../utils/storage.ts";

// Đơn "Đang xử lý" sẽ tự chuyển sang "Hoàn thành" sau khoảng thời gian này (mô phỏng)
export const ORDER_AUTO_COMPLETE_MS = 45_000;

interface OrderState {
  items: Order[];
}

const initialState: OrderState = { items: loadJSON<Order[]>(KEYS.orders, []) };

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    addOrder(state, action: PayloadAction<Order>) {
      state.items.unshift(action.payload);
    },
    completeOrder(state, action: PayloadAction<string>) {
      const order = state.items.find((o) => o.id === action.payload);
      if (order && order.status === "processing") {
        order.status = "completed";
        order.completedAt = new Date().toISOString();
      }
    },
    // Chỉ hủy được khi đơn chưa hoàn tất
    cancelOrder(state, action: PayloadAction<{ id: string; reason: string }>) {
      const order = state.items.find((o) => o.id === action.payload.id);
      if (order && order.status === "processing") {
        order.status = "cancelled";
        order.cancelReason = action.payload.reason;
        order.cancelledAt = new Date().toISOString();
      }
    },
  },
});

export const { addOrder, completeOrder, cancelOrder } = orderSlice.actions;
export default orderSlice.reducer;
