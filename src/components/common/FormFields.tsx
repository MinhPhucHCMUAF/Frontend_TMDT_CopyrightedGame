import { useState, type InputHTMLAttributes } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  id: string;
  label: string;
  onValue: (value: string) => void;
  error?: string;
  hint?: string;
}

export function TextField({
  id,
  label,
  onValue,
  error,
  hint,
  className = "",
  ...rest
}: TextFieldProps) {
  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label fw-semibold">
        {label}
      </label>
      <input
        id={id}
        className={`form-control ${error ? "is-invalid" : ""} ${className}`}
        onChange={(e) => onValue(e.target.value)}
        {...rest}
      />
      {error && <div className="invalid-feedback">{error}</div>}
      {!error && hint && <div className="form-text">{hint}</div>}
    </div>
  );
}

interface PasswordFieldProps {
  id: string;
  label: string;
  value: string;
  onValue: (value: string) => void;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
}

export function PasswordField({
  id,
  label,
  value,
  onValue,
  error,
  placeholder,
  autoComplete,
}: PasswordFieldProps) {
  const [show, setShow] = useState(false);
  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label fw-semibold">
        {label}
      </label>
      <div className="input-group has-validation">
        <input
          id={id}
          type={show ? "text" : "password"}
          className={`form-control ${error ? "is-invalid" : ""}`}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onChange={(e) => onValue(e.target.value)}
        />
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
        >
          <FontAwesomeIcon icon={show ? faEyeSlash : faEye} />
        </button>
        {error && <div className="invalid-feedback">{error}</div>}
      </div>
    </div>
  );
}
