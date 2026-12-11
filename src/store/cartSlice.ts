import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartItem, Product } from "../types/index.ts";
import { KEYS, loadJSON } from "../utils/storage.ts";
import type { RootState } from "./store.ts";

export const MAX_QTY = 10;

interface CartState {
  items: CartItem[];
  voucherCode: string | null;
}

const initialState: CartState = {
  items: loadJSON<CartItem[]>(KEYS.cart, []),
  voucherCode: loadJSON<string | null>(KEYS.voucher, null),
};

const clamp = (n: number) => Math.min(MAX_QTY, Math.max(1, n));

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(
      state,
      action: PayloadAction<{ product: Product; quantity?: number }>,
    ) {
      const { product, quantity } = action.payload;
      const existing = state.items.find((i) => i.product.id === product.id);
      if (existing) {
        if (quantity !== undefined)
          existing.quantity = clamp(existing.quantity + quantity);
      } else {
        state.items.push({ product, quantity: clamp(quantity ?? 1) });
      }
    },
    updateQuantity(
      state,
      action: PayloadAction<{ productId: string; quantity: number }>,
    ) {
      const item = state.items.find(
        (i) => i.product.id === action.payload.productId,
      );
      if (item) item.quantity = clamp(action.payload.quantity);
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.product.id !== action.payload);
    },
    clearCart(state) {
      state.items = [];
      state.voucherCode = null;
    },
    applyVoucher(state, action: PayloadAction<string>) {
      state.voucherCode = action.payload;
    },
    removeVoucher(state) {
      state.voucherCode = null;
    },
  },
});

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  applyVoucher,
  removeVoucher,
} = cartSlice.actions;

export const selectCartCount = (s: RootState) =>
  s.cart.items.reduce((sum, i) => sum + i.quantity, 0);

export const selectCartTotal = (s: RootState) =>
  s.cart.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

export default cartSlice.reducer;
