import { useState, type FormEvent } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import "../auth/shop.css";
import { PasswordField, TextField } from "../common/FormFields.tsx";
import { useAppDispatch, useAppSelector } from "../../store/hooks.ts";
import { setUser } from "../../store/authSlice.ts";
import { login } from "../../services/authService.ts";
import { getErrorMessage } from "../../utils/format.ts";
import { isEmail, type FormErrors } from "../../utils/validators.ts";

export default function Login() {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const user = useAppSelector((s) => s.auth.user);
  const redirectFrom = (location.state as { from?: string } | null)?.from;
  const from = redirectFrom ?? "/";

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<FormErrors<typeof form>>({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  // Đã đăng nhập (hoặc vừa đăng nhập xong) thì quay lại trang trước đó
  if (user) return <Navigate to={from} replace />;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: FormErrors<typeof form> = {};
    if (!isEmail(form.email)) next.email = "Email không hợp lệ.";
    if (!form.password) next.password = "Vui lòng nhập mật khẩu.";
    setErrors(next);
    setServerError("");
    if (Object.keys(next).length) return;

    setLoading(true);
    try {
      dispatch(setUser(await login(form.email, form.password)));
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
            <h1 className="h3 text-center brand mb-1">KHO GAME</h1>
            <p className="text-center text-muted mb-4">
              Đăng nhập vào tài khoản của bạn
            </p>

            {redirectFrom && (
              <div className="alert alert-info py-2">
                Vui lòng đăng nhập để tiếp tục.
              </div>
            )}
            {serverError && (
              <div className="alert alert-danger py-2">{serverError}</div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <TextField
                id="login-email"
                label="Email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onValue={(email) => setForm((f) => ({ ...f, email }))}
                error={errors.email}
              />
              <PasswordField
                id="login-password"
                label="Mật khẩu"
                autoComplete="current-password"
                placeholder="Nhập mật khẩu"
                value={form.password}
                onValue={(password) => setForm((f) => ({ ...f, password }))}
                error={errors.password}
              />
              <div className="text-end mb-3">
                <Link to="/forgot-password" className="small">
                  Quên mật khẩu?
                </Link>
              </div>
              <button className="btn btn-brand w-100 py-2" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" />
                    Đang đăng nhập...
                  </>
                ) : (
                  "Đăng nhập"
                )}
              </button>
            </form>

            <p className="text-center mt-4 mb-0">
              Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
