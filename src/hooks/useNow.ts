import { useEffect, useState } from "react";

// Trả về thời gian hiện tại, tự cập nhật mỗi intervalMs (dùng cho đồng hồ đếm ngược)
export function useNow(enabled = true, intervalMs = 1000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!enabled) return;
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [enabled, intervalMs]);
  return now;
}
