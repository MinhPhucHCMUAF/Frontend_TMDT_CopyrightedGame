import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API_URL } from "../api/api.ts";
import type { ApiVoucher } from "../types/index.ts";
interface VoucherState {
  api: ApiVoucher[];
  loaded: boolean;
}
const initialState: VoucherState = { api: [], loaded: false };
export const fetchVouchers = createAsyncThunk("vouchers/fetch", async () => {
  const res = await fetch(`${API_URL}/vouchers`);
  if (!res.ok) throw new Error("Không tải được mã giảm giá");
  return (await res.json()) as ApiVoucher[];
});
const voucherSlice = createSlice({
  name: "vouchers",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchVouchers.fulfilled, (state, action) => {
        state.api = action.payload;
        state.loaded = true;
      })
      .addCase(fetchVouchers.rejected, (state) => {
        state.loaded = true;
      });
  },
});

export default voucherSlice.reducer;
