import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    try {
      setIsSubmitting(true);

      // TODO: replace with real authentication API call.
      // Example:
      // const res = await fetch("/api/auth/login", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email, password }),
      // });
      // if (!res.ok) throw new Error("Invalid email or password");
      // const data = await res.json();
      // storeAuthToken(data.token, rememberMe);

      // Login successful -> open the dashboard (with sidebar/topbar/all its parts via DashboardLayout)
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      {/* LEFT SECTION */}
      <section className="auth-left">
        <div className="auth-overlay"></div>

        <div className="hero-content">
          <h2>Find Your Sweet Home</h2>
          <p>Schedule your site visit in just a few clicks</p>
        </div>
      </section>

      {/* RIGHT SECTION */}
      <section className="auth-right">
        <form className="login-card" onSubmit={handleLogin}>
          <h1 className="company-name">Company Name</h1>

          <h2 className="login-title">Log in</h2>

          <h3 className="portal-title">SUPER ADMIN PORTAL</h3>

          <p className="login-description">
            Log in to access your Super Admin dashboard and
            <br />
            manage vendors, listings, and platform performance
            <br />
            from one place.
          </p>

          {/* EMAIL */}
          <div className="form-group">
            <label htmlFor="email">Enter Email Address</label>

            <input
              id="email"
              type="email"
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="form-group">
            <label htmlFor="password">Password</label>

            <div className="password-box">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                👁
              </button>
            </div>
          </div>

          {/* OPTIONS */}
          <div className="login-options">
            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me</span>
            </label>

            <Link to="/forgot-password" className="forgot-link">
              Forgot Password?
            </Link>
          </div>

          {error && <p className="form-error">{error}</p>}

          {/* LOGIN */}
          <button type="submit" className="login-button" disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>
      </section>
    </div>
  );
}

export default Login;
