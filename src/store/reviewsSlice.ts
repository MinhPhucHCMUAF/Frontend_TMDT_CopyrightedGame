import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Review } from "../types/index.ts";
import { KEYS, loadJSON } from "../utils/storage.ts";
import { uid } from "../utils/format.ts";

// Vài đánh giá mẫu để trang chi tiết không trống khi demo
const seedReviews: Review[] = [
  {
    id: "seed-1",
    productId: "p1",
    userId: "seed-user-1",
    userName: "Minh Tuấn",
    rating: 5,
    comment: "Game cực kỳ cuốn, boss khó nhưng chiến thắng rất đã. Key kích hoạt nhanh.",
    createdAt: "2026-09-12T08:30:00.000Z",
    updatedAt: "2026-09-12T08:30:00.000Z",
  },
  {
    id: "seed-2",
    productId: "p1",
    userId: "seed-user-2",
    userName: "Thu Hà",
    rating: 4,
    comment: "Đồ họa đẹp, thế giới mở rộng. Hơi khó với người mới nhưng đáng tiền.",
    createdAt: "2026-09-20T14:10:00.000Z",
    updatedAt: "2026-09-20T14:10:00.000Z",
  },
  {
    id: "seed-3",
    productId: "p3",
    userId: "seed-user-1",
    userName: "Minh Tuấn",
    rating: 5,
    comment: "Giá rẻ mà chất lượng quá tốt, nhạc nền và lối chơi đều tuyệt vời.",
    createdAt: "2026-10-02T19:45:00.000Z",
    updatedAt: "2026-10-02T19:45:00.000Z",
  },
  {
    id: "seed-4",
    productId: "p5",
    userId: "seed-user-3",
    userName: "Quốc Bảo",
    rating: 5,
    comment: "Cốt truyện và nhiệm vụ phụ hay nhất từng chơi.",
    createdAt: "2026-10-15T10:00:00.000Z",
    updatedAt: "2026-10-15T10:00:00.000Z",
  },
];

interface ReviewsState {
  items: Review[];
}

const initialState: ReviewsState = {
  items: loadJSON<Review[]>(KEYS.reviews, seedReviews),
};

const reviewsSlice = createSlice({
  name: "reviews",
  initialState,
  reducers: {
    // Mỗi người chỉ có 1 đánh giá cho 1 game: đã có thì sửa, chưa có thì thêm
    saveReview(
      state,
      action: PayloadAction<{
        productId: string;
        userId: string;
        userName: string;
        rating: number;
        comment: string;
      }>,
    ) {
      const p = action.payload;
      const now = new Date().toISOString();
      const existing = state.items.find(
        (r) => r.productId === p.productId && r.userId === p.userId,
      );
      if (existing) {
        existing.rating = p.rating;
        existing.comment = p.comment;
        existing.userName = p.userName;
        existing.updatedAt = now;
      } else {
        state.items.push({ id: uid(), ...p, createdAt: now, updatedAt: now });
      }
    },
    deleteReview(state, action: PayloadAction<string>) {
      state.items = state.items.filter((r) => r.id !== action.payload);
    },
  },
});

export const { saveReview, deleteReview } = reviewsSlice.actions;
export default reviewsSlice.reducer;
