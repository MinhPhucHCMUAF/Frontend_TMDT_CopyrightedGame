import type { Voucher } from "../types/index.ts";

const inDays = (n: number) => new Date(Date.now() + n * 86_400_000).toISOString();

// Voucher mô phỏng, ngày hết hạn tính tương đối so với lúc mở trang để lúc nào demo cũng có mã còn hạn
export const vouchers: Voucher[] = [
  {
    code: "WELCOME10",
    title: "Chào bạn mới",
    description: "Giảm 10% cho đơn hàng đầu tiên",
    type: "percent",
    value: 10,
    maxDiscount: 100000,
    minOrder: 200000,
    expiresAt: inDays(30),
  },
  {
    code: "GAME50K",
    title: "Giảm 50K",
    description: "Giảm trực tiếp 50.000₫ cho đơn từ 300.000₫",
    type: "fixed",
    value: 50000,
    minOrder: 300000,
    expiresAt: inDays(14),
  },
  {
    code: "SALE20",
    title: "Siêu sale 20%",
    description: "Giảm 20% tối đa 200.000₫ cho đơn từ 800.000₫",
    type: "percent",
    value: 20,
    maxDiscount: 200000,
    minOrder: 800000,
    expiresAt: inDays(7),
  },
  {
    code: "BIGSALE100",
    title: "Đại tiệc game",
    description: "Giảm 100.000₫ cho đơn từ 1.000.000₫",
    type: "fixed",
    value: 100000,
    minOrder: 1000000,
    expiresAt: inDays(60),
  },
  {
    code: "STUDENT15",
    title: "Ưu đãi sinh viên",
    description: "Giảm 15% tối đa 150.000₫ cho đơn từ 150.000₫",
    type: "percent",
    value: 15,
    maxDiscount: 150000,
    minOrder: 150000,
    expiresAt: inDays(90),
  },
  {
    code: "OLD2026",
    title: "Khuyến mãi đã kết thúc",
    description: "Giảm 25% - chương trình đã hết hạn",
    type: "percent",
    value: 25,
    maxDiscount: 250000,
    minOrder: 0,
    expiresAt: inDays(-5),
  },
];

export const findVoucher = (code: string) =>
  vouchers.find((v) => v.code === code.trim().toUpperCase());
