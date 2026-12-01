import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Building2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Users,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const { showToast } = useToast();

  const redirectPath = location.state?.from?.pathname || "/dashboard";

  const [formData, setFormData] = useState(() => ({
    email: localStorage.getItem("ems_remember_email") || "admin@employeepro.com",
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

  const fillDemoCredentials = () => {
    setFormData({
      email: "admin@employeepro.com",
      password: "password123",
      rememberMe: true,
    });
    setError("");
    setFieldErrors({});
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
      <div className="login-shell">
        {/* Left Visual Showcase Panel */}
        <section className="login-visual" aria-label="Platform highlights">
          <div className="login-visual-inner">
            <div className="visual-brand">
              <div className="visual-logo">
                <Building2 size={22} />
              </div>
              <div>
                <strong>
                  EMPLOYEE<span>PRO</span>
                </strong>
                <small>Enterprise HR Platform</small>
              </div>
            </div>

            <div className="visual-copy">
              <span className="visual-pill">2026 Enterprise Workforce Suite</span>
              <h1>Manage people, payroll, and performance in one place.</h1>
              <p>
                Streamline attendance tracking, leave approvals, recruitment
                pipelines, and executive analytics from a unified command center.
              </p>
            </div>

            {/* Illustrated Dashboard Preview Card */}
            <div className="visual-preview-card" aria-hidden="true">
              <div className="preview-card-top">
                <span className="preview-title">Live Organization Snapshot</span>
                <span className="preview-badge">96.4% Active</span>
              </div>

              <div className="preview-metrics">
                <div className="preview-metric">
                  <Users size={17} />
                  <div>
                    <strong>248</strong>
                    <small>Employees</small>
                  </div>
                </div>
                <div className="preview-metric">
                  <CheckCircle2 size={17} />
                  <div>
                    <strong>94%</strong>
                    <small>Attendance</small>
                  </div>
                </div>
              </div>

              <div className="preview-bars">
                <span style={{ height: "42%" }} />
                <span style={{ height: "68%" }} />
                <span style={{ height: "55%" }} />
                <span style={{ height: "86%" }} />
                <span style={{ height: "74%" }} />
                <span style={{ height: "94%" }} />
              </div>
            </div>

            <div className="visual-trust">
              <span>
                <ShieldCheck size={16} /> Protected Admin Routes
              </span>
              <span>
                <CheckCircle2 size={16} /> Role-Based HR Workspace
              </span>
            </div>
          </div>
        </section>

        {/* Right Login Form Panel */}
        <section className="login-form-panel">
          <div className="login-card">
            <div className="login-mobile-brand">
              <div className="login-logo">
                <Building2 size={22} />
              </div>
              <div>
                <strong>
                  EMPLOYEE<span>PRO</span>
                </strong>
                <small>Enterprise HR Platform</small>
              </div>
            </div>

            <div className="login-heading">
              <h2>Sign in to your account</h2>
              <p>Enter your credentials to access the Admin Dashboard.</p>
            </div>

            {error && (
              <div className="login-error" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="login-form-group">
                <label htmlFor="email">Email Address or Username</label>
                <div className="input-icon-wrap">
                  <Mail size={17} className="input-leading-icon" />
                  <input
                    type="text"
                    id="email"
                    name="email"
                    placeholder="admin@employeepro.com"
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
                <label htmlFor="password">Password</label>
                <div className="password-wrapper">
                  <Lock size={17} className="input-leading-icon" />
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
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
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

              <button
                type="submit"
                className="login-submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="spin-icon" />
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to Dashboard</span>
                    <ArrowRight size={17} />
                  </>
                )}
              </button>
            </form>

            <div className="demo-credentials-box">
              <div>
                <strong>Demo Admin Access</strong>
                <small>admin@employeepro.com • password123</small>
              </div>
              <button
                type="button"
                className="demo-fill-btn"
                onClick={fillDemoCredentials}
              >
                Use Demo
              </button>
            </div>

            <div className="login-switch">
              Don&apos;t have an account? <Link to="/signup">Create Account</Link>
            </div>

            <div className="login-footer">
              <p>&copy; {new Date().getFullYear()} EmployeePro HR Systems. All rights reserved.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
