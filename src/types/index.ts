export interface Product {
  id: string;
  name: string;
  platform: string;
  genre: string;
  description: string;
  price: number;
  originalPrice?: number;
  gradient: string;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  address: string;
  createdAt: string;
}

export interface StoredUser extends User {
  password: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type PaymentMethodId = "momo" | "zalopay" | "vnpay" | "visa";

export interface OrderItem {
  productId: string;
  name: string;
  platform: string;
  gradient: string;
  price: number;
  quantity: number;
  keys: string[];
}

export type OrderStatus = "processing" | "completed" | "cancelled";

export interface Order {
  id: string;
  userId: string;
  createdAt: string;
  status: OrderStatus;
  completedAt?: string;
  cancelledAt?: string;
  cancelReason?: string;
  // Đơn cũ (trước khi có voucher) không có 3 trường dưới -> coi như không giảm giá
  subtotal?: number;
  discount?: number;
  voucherCode?: string;
  paymentMethod: PaymentMethodId;
  buyer: { fullName: string; email: string; phone: string };
  items: OrderItem[];
  total: number;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
}

export interface Voucher {
  code: string;
  title: string;
  description: string;
  type: "percent" | "fixed";
  value: number;
  maxDiscount?: number;
  minOrder: number;
  expiresAt: string;
}

export interface ApiVoucher {
  id: string;
  voucherName: string;
  voucherCode: string;
  discountAmount: number;
  voucherImage?: string;
  createdAt: string;
  expiredAt: string;
}
