// Giả lập backend xác thực bằng localStorage. Khi có API thật chỉ cần thay thân các hàm này.
import type { StoredUser, User } from "../types/index.ts";
import { KEYS, loadJSON, removeKey, saveJSON } from "../utils/storage.ts";
import { uid } from "../utils/format.ts";

export const DEMO_RESET_CODE = "123456";

const wait = (ms = 600) => new Promise<void>((r) => setTimeout(r, ms));
const normalize = (email: string) => email.trim().toLowerCase();
const getUsers = () => loadJSON<StoredUser[]>(KEYS.users, []);
const saveUsers = (users: StoredUser[]) => saveJSON(KEYS.users, users);

function toPublic(u: StoredUser): User {
  return {
    id: u.id,
    fullName: u.fullName,
    email: u.email,
    phone: u.phone,
    dob: u.dob,
    address: u.address,
    createdAt: u.createdAt,
  };
}

export function getSessionUser(): User | null {
  const id = loadJSON<string | null>(KEYS.session, null);
  const found = id ? getUsers().find((u) => u.id === id) : undefined;
  return found ? toPublic(found) : null;
}

export async function register(input: {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}): Promise<User> {
  await wait();
  const users = getUsers();
  const email = normalize(input.email);
  if (users.some((u) => u.email === email)) {
    throw new Error("Email này đã được đăng ký.");
  }
  const user: StoredUser = {
    id: uid(),
    fullName: input.fullName.trim(),
    email,
    phone: input.phone.replace(/\s/g, ""),
    dob: "",
    address: "",
    createdAt: new Date().toISOString(),
    password: input.password,
  };
  saveUsers([...users, user]);
  saveJSON(KEYS.session, user.id);
  return toPublic(user);
}

export async function login(email: string, password: string): Promise<User> {
  await wait();
  const user = getUsers().find((u) => u.email === normalize(email));
  if (!user || user.password !== password) {
    throw new Error("Email hoặc mật khẩu không đúng.");
  }
  saveJSON(KEYS.session, user.id);
  return toPublic(user);
}

export function logout() {
  removeKey(KEYS.session);
}

export async function updateProfile(
  id: string,
  patch: Partial<Pick<User, "fullName" | "phone" | "dob" | "address">>,
): Promise<User> {
  await wait(500);
  const users = getUsers();
  const idx = users.findIndex((u) => u.id === id);
  if (idx < 0) throw new Error("Không tìm thấy tài khoản.");
  users[idx] = { ...users[idx], ...patch };
  saveUsers(users);
  return toPublic(users[idx]);
}

export async function changePassword(
  id: string,
  current: string,
  next: string,
): Promise<void> {
  await wait(500);
  const users = getUsers();
  const idx = users.findIndex((u) => u.id === id);
  if (idx < 0) throw new Error("Không tìm thấy tài khoản.");
  if (users[idx].password !== current) {
    throw new Error("Mật khẩu hiện tại không đúng.");
  }
  users[idx] = { ...users[idx], password: next };
  saveUsers(users);
}

export async function requestPasswordReset(email: string): Promise<void> {
  await wait();
  if (!getUsers().some((u) => u.email === normalize(email))) {
    throw new Error("Email này chưa được đăng ký.");
  }
}

export async function resetPassword(
  email: string,
  code: string,
  newPassword: string,
): Promise<void> {
  await wait();
  if (code.trim() !== DEMO_RESET_CODE) {
    throw new Error("Mã xác nhận không đúng.");
  }
  const users = getUsers();
  const idx = users.findIndex((u) => u.email === normalize(email));
  if (idx < 0) throw new Error("Không tìm thấy tài khoản.");
  users[idx] = { ...users[idx], password: newPassword };
  saveUsers(users);
}
