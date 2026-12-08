export const MIN_PASSWORD = 6;

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

// SĐT Việt Nam: 0xxxxxxxxx hoặc +84xxxxxxxxx
export const isPhone = (v: string) => /^(0|\+84)\d{9}$/.test(v.replace(/\s/g, ""));

export type FormErrors<T> = Partial<Record<keyof T, string>>;
