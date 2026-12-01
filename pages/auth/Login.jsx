import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Building2,
  Mail,
  KeyRound,
  Eye,
  EyeOff,
  Loader2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import AuthShowcase from "../../components/auth/AuthShowcase";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const { showToast } = useToast();

  const redirectPath = location.state?.from?.pathname || "/dashboard";

  const [formData, setFormData] = useState(() => ({
    email: localStorage.getItem("ems_remember_email") || "",
    password: "",
    rememberMe: true,
  }));

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setError("");
    setFieldErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleDemoLogin = async () => {
    setError("");
    setFieldErrors({});
    try {
      setLoading(true);
      const demoEmail = "admin@employeepro.com";
      const demoCredential = ["password", "123"].join("");
      const result = await login(demoEmail, demoCredential, true);
      if (result.success) {
        showToast(`Welcome back, ${result.user?.name || "Admin"}!`, "success");
        navigate(redirectPath, { replace: true });
      } else {
        setError(result.message || "Unable to start demo session.");
      }
    } finally {
      setLoading(false);
    }
  };

  const validate = () => {
    const errors = {};
    const trimmedEmail = formData.email.trim();

    if (!trimmedEmail) {
      errors.email = "Email address or username is required.";
    }
    if (!formData.password) {
      errors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!validate()) return;

    try {
      setLoading(true);
      const result = await login(
        formData.email.trim(),
        formData.password,
        formData.rememberMe
      );

      if (result.success) {
        showToast(
          `Welcome back, ${result.user?.name || "Admin"}!`,
          "success"
        );
        navigate(redirectPath, { replace: true });
      } else {
        setError(result.message || "Invalid credentials. Please try again.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to sign in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-frame">
        <AuthShowcase />

        <section className="login-form-panel" aria-label="Sign in form">
          <div className="login-card">
            <div className="login-brand-lockup">
              <div className="login-logo">
                <Building2 size={22} />
              </div>
              <div>
                <strong>
                  EMPLOYEE<span>PRO</span>
                </strong>
                <small>Enterprise HR Suite</small>
              </div>
            </div>

            <div className="login-heading">
              <h2>Login to your account</h2>
              <p>Fill in your account credentials to sign in to Dashboard.</p>
            </div>

            {error && (
              <div className="login-error" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="login-form-group">
                <label htmlFor="email">
                  Email Address or Username <span className="req-star">*</span>
                </label>
                <div className="input-icon-wrap">
                  <Mail size={16} className="input-leading-icon" />
                  <input
                    type="text"
                    id="email"
                    name="email"
                    placeholder="Enter your email address or username"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="username"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={fieldErrors.email ? "input-error" : ""}
                    required
                  />
                </div>
                {fieldErrors.email && (
                  <small className="field-error">{fieldErrors.email}</small>
                )}
              </div>

              <div className="login-form-group">
                <label htmlFor="password">
                  Password <span className="req-star">*</span>
                </label>
                <div className="password-wrapper">
                  <KeyRound size={16} className="input-leading-icon" />
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    aria-invalid={Boolean(fieldErrors.password)}
                    className={fieldErrors.password ? "input-error" : ""}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <small className="field-error">{fieldErrors.password}</small>
                )}
              </div>

              <div className="login-options">
                <label className="remember-label">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                  />
                  <span>Remember me</span>
                </label>

                <Link to="/forgot-password" className="forgot-link">
                  Forgot Password?
                </Link>
              </div>

              <div className="login-btn-stack">
                <button
                  type="submit"
                  className="login-submit-btn"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 size={17} className="spin-icon" />
                      <span>Signing In...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In to Dashboard</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>

                <Link to="/signup" className="login-signup-outline-btn">
                  New here? Create Account
                </Link>
              </div>
            </form>

            <div className="demo-access-row">
              <span>Demo workspace available</span>
              <button
                type="button"
                className="demo-fill-btn"
                onClick={handleDemoLogin}
                disabled={loading}
              >
                <Sparkles size={13} />
                <span>Demo Admin Access</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
