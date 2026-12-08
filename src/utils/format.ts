export const formatVND = (n: number) => n.toLocaleString("vi-VN") + " ₫";

export const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

export const uid = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

const KEY_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const keyPart = () =>
  Array.from(
    { length: 5 },
    () => KEY_CHARS[Math.floor(Math.random() * KEY_CHARS.length)],
  ).join("");

// Key game giả lập, dạng XXXXX-XXXXX-XXXXX
export const generateGameKey = () => [keyPart(), keyPart(), keyPart()].join("-");

export const generateOrderId = () =>
  "KG" + Date.now().toString().slice(-8) + Math.floor(Math.random() * 90 + 10);

export const getErrorMessage = (e: unknown) =>
  e instanceof Error ? e.message : "Đã có lỗi xảy ra, vui lòng thử lại.";

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
