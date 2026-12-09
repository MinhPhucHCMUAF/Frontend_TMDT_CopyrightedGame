import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import "../auth/shop.css";
import { PasswordField, TextField } from "../common/FormFields.tsx";
import {
  DEMO_RESET_CODE,
  requestPasswordReset,
  resetPassword,
} from "../../services/authService.ts";
import { getErrorMessage } from "../../utils/format.ts";
import { MIN_PASSWORD, isEmail } from "../../utils/validators.ts";

export default function ForgotPassword() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmail = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError("");
    if (!isEmail(email)) return setErrors({ email: "Email không hợp lệ." });
    setErrors({});
    setLoading(true);
    try {
      await requestPasswordReset(email);
      setStep(2);
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError("");
    const next: Record<string, string> = {};
    if (!code.trim()) next.code = "Vui lòng nhập mã xác nhận.";
    if (password.length < MIN_PASSWORD)
      next.password = `Mật khẩu tối thiểu ${MIN_PASSWORD} ký tự.`;
    if (confirm !== password) next.confirm = "Mật khẩu nhập lại không khớp.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    try {
      await resetPassword(email, code, password);
      setStep(3);
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="shop-page">
      <div className="container">
        <div className="card auth-card">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 text-center brand mb-1">Quên mật khẩu</h1>

            {step < 3 && (
              <>
                <p className="text-center text-muted mb-3">
                  Bước {step}/2 -{" "}
                  {step === 1 ? "Nhập email đã đăng ký" : "Đặt mật khẩu mới"}
                </p>
                <div className="progress mb-4" style={{ height: 6 }}>
                  <div
                    className="progress-bar bg-warning"
                    style={{ width: step === 1 ? "50%" : "100%" }}
                  />
                </div>
              </>
            )}

            {serverError && (
              <div className="alert alert-danger py-2">{serverError}</div>
            )}

            {step === 1 && (
              <form onSubmit={handleEmail} noValidate>
                <TextField
                  id="fp-email"
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onValue={setEmail}
                  error={errors.email}
                  hint="Chúng tôi sẽ gửi mã xác nhận đến email này."
                />
                <button className="btn btn-brand w-100 py-2" disabled={loading}>
                  {loading ? (
                    <span className="spinner-border spinner-border-sm" />
                  ) : (
                    "Gửi mã xác nhận"
                  )}
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleReset} noValidate>
                <div className="alert alert-info py-2">
                  Mã xác nhận đã được gửi tới <strong>{email}</strong>.
                  <br />
                  <small>
                    (Mô phỏng - mã demo: <strong>{DEMO_RESET_CODE}</strong>)
                  </small>
                </div>
                <TextField
                  id="fp-code"
                  label="Mã xác nhận"
                  inputMode="numeric"
                  value={code}
                  onValue={setCode}
                  error={errors.code}
                />
                <PasswordField
                  id="fp-password"
                  label="Mật khẩu mới"
                  autoComplete="new-password"
                  value={password}
                  onValue={setPassword}
                  error={errors.password}
                />
                <PasswordField
                  id="fp-confirm"
                  label="Nhập lại mật khẩu mới"
                  autoComplete="new-password"
                  value={confirm}
                  onValue={setConfirm}
                  error={errors.confirm}
                />
                <button className="btn btn-brand w-100 py-2" disabled={loading}>
                  {loading ? (
                    <span className="spinner-border spinner-border-sm" />
                  ) : (
                    "Đặt lại mật khẩu"
                  )}
                </button>
                <button
                  type="button"
                  className="btn btn-link w-100 mt-2"
                  onClick={() => {
                    setStep(1);
                    setServerError("");
                    setErrors({});
                  }}
                >
                  Đổi email khác
                </button>
              </form>
            )}

            {step === 3 && (
              <div className="text-center py-3">
                <div className="display-4 text-success mb-2">✓</div>
                <h2 className="h5">Đặt lại mật khẩu thành công!</h2>
                <p className="text-muted">
                  Bạn có thể đăng nhập bằng mật khẩu mới.
                </p>
                <Link to="/login" className="btn btn-brand px-4">
                  Về trang đăng nhập
                </Link>
              </div>
            )}

            {step < 3 && (
              <p className="text-center mt-4 mb-0">
                <Link to="/login">← Quay lại đăng nhập</Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
