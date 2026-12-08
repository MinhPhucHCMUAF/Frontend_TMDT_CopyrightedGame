export const KEYS = {
  users: "kg_users",
  session: "kg_session",
  cart: "kg_cart",
  orders: "kg_orders",
  voucher: "kg_voucher",
  favorites: "kg_favorites",
  reviews: "kg_reviews",
} as const;

export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function saveJSON(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // bỏ qua (private mode / hết dung lượng)
  }
}

export function removeKey(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    // bỏ qua
  }
}
