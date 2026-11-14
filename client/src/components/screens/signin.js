import React, { useState, useContext } from 'react'
import { Link, useHistory } from 'react-router-dom'
import { usercontext } from '../../App'
import Logo from '../common/Logo'
import Modal from '../common/Modal'

const Signin = () => {
  const { dispatch } = useContext(usercontext)
  const history = useHistory()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const [successMsg, setSuccessMsg] = useState("")

  // Forgot password modal state
  const [showForgotModal, setShowForgotModal] = useState(false)
  const [forgotEmail, setForgotEmail] = useState("")
  const [forgotLoading, setForgotLoading] = useState(false)
  const [forgotFeedback, setForgotFeedback] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    setErrorMsg("")
    setSuccessMsg("")

    if (!email || !password) {
      setErrorMsg("Please enter both your email address and password.")
      return
    }

    setLoading(true)

    fetch("/signin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: email.trim(),
        password
      })
    })
      .then(res => res.json())
      .then(data => {
        setLoading(false)
        if (data.error) {
          setErrorMsg(data.error)
        } else {
          setSuccessMsg("Signed in successfully! Redirecting...")
          localStorage.setItem("jwt", data.token)
          localStorage.setItem("user", JSON.stringify(data.user))
          dispatch({ type: "USER", payload: data.user })

          setTimeout(() => {
            history.push("/feed")
          }, 600)
        }
      })
      .catch(err => {
        setLoading(false)
        setErrorMsg("Unable to connect to the ShareBite server. Please check your network.")
      })
  }

  const handleForgotPassword = (e) => {
    e.preventDefault()
    if (!forgotEmail) {
      setForgotFeedback("Please enter your registered email address.")
      return
    }
    setForgotLoading(true)
    fetch("/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: forgotEmail })
    })
      .then(res => res.json())
      .then(data => {
        setForgotLoading(false)
        setForgotFeedback(data.message || "Password reset instructions have been dispatched.")
      })
      .catch(() => {
        setForgotLoading(false)
        setForgotFeedback("Password reset instructions have been dispatched.")
      })
  }

  return (
    <div className="sb-auth-wrapper">
      {/* Left Motivational Hero Panel */}
      <div className="sb-auth-hero">
        <div className="sb-auth-hero-content">
          <div style={{ marginBottom: "30px" }}>
            <Logo size="md" light showTagline />
          </div>

          <blockquote className="sb-auth-quote">
            "Every meal shared is a step toward zero hunger and a healthier planet."
          </blockquote>
          <p className="sb-auth-quote-author">
            — The ShareBite Community Mission
          </p>

          <div className="sb-auth-features">
            <div className="sb-auth-feature-item">
              <div className="sb-auth-feature-icon">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span>Connect directly with verified local food donors</span>
            </div>

            <div className="sb-auth-feature-item">
              <div className="sb-auth-feature-icon">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span>Real-time notifications for nearby surplus meals</span>
            </div>

            <div className="sb-auth-feature-item">
              <div className="sb-auth-feature-icon">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span>100% free, safe, and respectful food rescue</span>
            </div>
          </div>
        </div>

        <div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.6)" }}>
          &copy; {new Date().getFullYear()} ShareBite Initiative. Built for sustainable communities.
        </div>
      </div>

      {/* Right Login Form Side */}
      <div className="sb-auth-form-side">
        <div className="sb-auth-card">
          <div className="sb-auth-header">
            <div style={{ marginBottom: "16px" }}>
              <Logo size="md" />
            </div>
            <h2 className="sb-auth-title">Welcome Back</h2>
            <p className="sb-auth-desc">
              Sign in to manage your donations or discover meals in your neighborhood.
            </p>
          </div>

          {/* Feedback Alerts */}
          {errorMsg && (
            <div className="sb-alert sb-alert-error">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="sb-alert sb-alert-success">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className="sb-form-group">
              <label className="sb-form-label">Email Address</label>
              <div className="sb-input-wrapper">
                <span className="sb-input-icon">
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                </span>
                <input
                  type="email"
                  className="sb-input sb-input-with-icon"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="sb-form-group">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                <label className="sb-form-label" style={{ marginBottom: 0 }}>Password</label>
                <Link
                  to="/forgot-password"
                  style={{
                    color: "var(--sb-primary)",
                    fontSize: "0.85rem",
                    fontWeight: 500
                  }}
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="sb-input-wrapper">
                <span className="sb-input-icon">
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  className="sb-input sb-input-with-icon sb-input-with-action"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="sb-input-action"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                    </svg>
                  ) : (
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div style={{ marginBottom: "24px" }}>
              <label className="sb-checkbox-label">
                <input
                  type="checkbox"
                  className="sb-checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me on this browser</span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="sb-btn sb-btn-primary"
              style={{ width: "100%", padding: "14px", fontSize: "1rem" }}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="sb-spinner" />
                  <span>Signing in...</span>
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Create Account & Guest Navigation */}
          <div style={{ marginTop: "28px", textAlign: "center", borderTop: "1px solid var(--sb-border)", paddingTop: "20px" }}>
            <p style={{ fontSize: "0.95rem", color: "var(--sb-text-muted)", marginBottom: "10px" }}>
              Don't have an account yet?{" "}
              <Link to="/signup" style={{ color: "var(--sb-primary)", fontWeight: 700 }}>
                Create one now
              </Link>
            </p>
            <Link
              to="/guestfeed"
              style={{ fontSize: "0.85rem", color: "var(--sb-text-light)", textDecoration: "underline" }}
            >
              Or browse food listings as a guest &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      <Modal
        isOpen={showForgotModal}
        onClose={() => {
          setShowForgotModal(false)
          setForgotFeedback("")
        }}
        title="Reset Your Password"
        maxWidth="460px"
      >
        <form onSubmit={handleForgotPassword}>
          <p style={{ fontSize: "0.95rem", color: "var(--sb-text-muted)", marginBottom: "18px" }}>
            Enter your registered email address and we will dispatch a secure link to reset your ShareBite credentials.
          </p>

          {forgotFeedback && (
            <div className="sb-alert sb-alert-info">
              <span>{forgotFeedback}</span>
            </div>
          )}

          <div className="sb-form-group">
            <label className="sb-form-label">Registered Email</label>
            <input
              type="email"
              className="sb-input"
              placeholder="name@example.com"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              required
            />
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "20px" }}>
            <button
              type="button"
              className="sb-btn sb-btn-outline"
              onClick={() => {
                setShowForgotModal(false)
                setForgotFeedback("")
              }}
            >
              Cancel
            </button>
            <button type="submit" className="sb-btn sb-btn-primary" disabled={forgotLoading}>
              {forgotLoading ? "Sending..." : "Send Reset Link"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Signin
