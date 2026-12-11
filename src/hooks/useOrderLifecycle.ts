import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks.ts";
import { ORDER_AUTO_COMPLETE_MS, completeOrder } from "../store/orderSlice.ts";

// Mô phỏng hệ thống xử lý: đơn "Đang xử lý" quá hạn sẽ tự "Hoàn thành".
// Gọi 1 lần ở Layout để chạy ở mọi trang (và xử lý cả đơn quá hạn khi vừa mở lại web).
export function useOrderLifecycle() {
  const dispatch = useAppDispatch();
  const orders = useAppSelector((s) => s.orders.items);

  useEffect(() => {
    const pending = orders.filter((o) => o.status === "processing");
    if (pending.length === 0) return;
    const tick = () => {
      const now = Date.now();
      pending.forEach((o) => {
        if (now - new Date(o.createdAt).getTime() >= ORDER_AUTO_COMPLETE_MS)
          dispatch(completeOrder(o.id));
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [orders, dispatch]);
}
