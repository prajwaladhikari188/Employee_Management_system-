
import React from "react";

export default function Input({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder = "Enter here...",
  error,
  required = false,
  disabled = false,
  className = "",
  ...props
}) {
  return (
    <div className={`form-group ${className}`}>
      {label && (
        <label htmlFor={name} className="form-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className={`form-control ${error ? "input-error" : ""}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...props}
      />

      {error && (
        <small id={`${name}-error`} className="error-message">
          {error}
        </small>
      )}
    </div>
  );
}
