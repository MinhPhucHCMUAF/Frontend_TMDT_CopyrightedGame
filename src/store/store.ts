import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice.ts";
import cartReducer from "./cartSlice.ts";
import orderReducer from "./orderSlice.ts";
import favoritesReducer from "./favoritesSlice.ts";
import reviewsReducer from "./reviewsSlice.ts";
import voucherReducer from "./voucherSlice.ts";
import { KEYS, saveJSON } from "../utils/storage.ts";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    orders: orderReducer,
    favorites: favoritesReducer,
    reviews: reviewsReducer,
    vouchers: voucherReducer,
  },
});

// Lưu vào localStorage để F5 không mất dữ liệu
store.subscribe(() => {
  const state = store.getState();
  saveJSON(KEYS.cart, state.cart.items);
  saveJSON(KEYS.voucher, state.cart.voucherCode);
  saveJSON(KEYS.orders, state.orders.items);
  saveJSON(KEYS.favorites, state.favorites.byUser);
  saveJSON(KEYS.reviews, state.reviews.items);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
