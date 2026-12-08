import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { KEYS, loadJSON } from "../utils/storage.ts";

interface FavoritesState {
  byUser: Record<string, string[]>;
}

const initialState: FavoritesState = {
  byUser: loadJSON<Record<string, string[]>>(KEYS.favorites, {}),
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite(
      state,
      action: PayloadAction<{ userId: string; productId: string }>,
    ) {
      const { userId, productId } = action.payload;
      const list = state.byUser[userId] ?? [];
      state.byUser[userId] = list.includes(productId)
        ? list.filter((id) => id !== productId)
        : [...list, productId];
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
