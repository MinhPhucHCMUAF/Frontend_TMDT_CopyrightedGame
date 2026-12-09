import { useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import "../auth/shop.css";
import { PasswordField, TextField } from "../common/FormFields.tsx";
import { useAppDispatch, useAppSelector } from "../../store/hooks.ts";
import { setUser } from "../../store/authSlice.ts";
import { register } from "../../services/authService.ts";
import { getErrorMessage } from "../../utils/format.ts";
import {
  MIN_PASSWORD,
  isEmail,
  isPhone,
  type FormErrors,
} from "../../utils/validators.ts";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  confirm: "",
};

export default function Register() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);

  const [form, setForm] = useState(initialForm);
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<
    FormErrors<typeof form & { agree: string }>
  >({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  // Đăng ký xong tự đăng nhập và về trang chủ
  if (user) return <Navigate to="/" replace />;

  const set = (key: keyof typeof form) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: FormErrors<typeof form & { agree: string }> = {};
    if (form.fullName.trim().length < 2)
      next.fullName = "Vui lòng nhập họ tên.";
    if (!isEmail(form.email)) next.email = "Email không hợp lệ.";
    if (!isPhone(form.phone))
      next.phone = "Số điện thoại không hợp lệ (VD: 0901234567).";
    if (form.password.length < MIN_PASSWORD)
      next.password = `Mật khẩu tối thiểu ${MIN_PASSWORD} ký tự.`;
    if (form.confirm !== form.password)
      next.confirm = "Mật khẩu nhập lại không khớp.";
    if (!agree) next.agree = "Bạn cần đồng ý với điều khoản sử dụng.";
    setErrors(next);
    setServerError("");
    if (Object.keys(next).length) return;

    setLoading(true);
    try {
      dispatch(setUser(await register(form)));
    } catch (err) {
      setServerError(getErrorMessage(err));
      setLoading(false);
    }
  };

  return (
    <div className="shop-page">
      <div className="container">
        <div className="card auth-card">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 text-center brand mb-1">Tạo tài khoản</h1>
            <p className="text-center text-muted mb-4">
              Đăng ký để mua game bản quyền tại KHO GAME
            </p>

            {serverError && (
              <div className="alert alert-danger py-2">{serverError}</div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <TextField
                id="reg-name"
                label="Họ và tên"
                autoComplete="name"
                value={form.fullName}
                onValue={set("fullName")}
                error={errors.fullName}
              />
              <TextField
                id="reg-email"
                label="Email"
                type="email"
                autoComplete="email"
                value={form.email}
                onValue={set("email")}
                error={errors.email}
                hint="Key game sẽ được gửi về email này."
              />
              <TextField
                id="reg-phone"
                label="Số điện thoại"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onValue={set("phone")}
                error={errors.phone}
              />
              <PasswordField
                id="reg-password"
                label="Mật khẩu"
                autoComplete="new-password"
                value={form.password}
                onValue={set("password")}
                error={errors.password}
              />
              <PasswordField
                id="reg-confirm"
                label="Nhập lại mật khẩu"
                autoComplete="new-password"
                value={form.confirm}
                onValue={set("confirm")}
                error={errors.confirm}
              />

              <div className="form-check mb-3">
                <input
                  id="reg-agree"
                  type="checkbox"
                  className={`form-check-input ${errors.agree ? "is-invalid" : ""}`}
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                />
                <label htmlFor="reg-agree" className="form-check-label">
                  Tôi đồng ý với <Link to="/">Điều khoản sử dụng</Link> và{" "}
                  <Link to="/">Chính sách bảo mật</Link>
                </label>
                {errors.agree && (
                  <div className="invalid-feedback">{errors.agree}</div>
                )}
              </div>

              <button className="btn btn-brand w-100 py-2" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" />
                    Đang tạo tài khoản...
                  </>
                ) : (
                  "Đăng ký"
                )}
              </button>
            </form>

            <p className="text-center mt-4 mb-0">
              Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
