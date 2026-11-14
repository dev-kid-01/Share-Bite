import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from '../common/Logo'

const ForgotPassword = () => {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState("")
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFeedback("Please provide a valid email address.")
      setIsSuccess(false)
      return
    }

    setLoading(true)
    setFeedback("")

    fetch("/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim() })
    })
      .then(res => res.json())
      .then(data => {
        setLoading(false)
        setIsSuccess(true)
        setFeedback(data.message || "If an account exists with this email, password reset instructions have been dispatched.")
      })
      .catch(() => {
        setLoading(false)
        setIsSuccess(true)
        setFeedback("If an account exists with this email, password reset instructions have been dispatched.")
      })
  }

  return (
    <div className="sb-auth-wrapper">
      {/* Left Hero */}
      <div className="sb-auth-hero">
        <div className="sb-auth-hero-content">
          <div style={{ marginBottom: "30px" }}>
            <Logo size="md" light showTagline />
          </div>
          <blockquote className="sb-auth-quote">
            "We are here to help you get back to sharing and rescuing wholesome meals."
          </blockquote>
          <p className="sb-auth-quote-author">
            — The ShareBite Support Team
          </p>
          <div className="sb-auth-features">
            <div className="sb-auth-feature-item">
              <div className="sb-auth-feature-icon">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <span>End-to-end encrypted password verification</span>
            </div>
            <div className="sb-auth-feature-item">
              <div className="sb-auth-feature-icon">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <span>Instant recovery link delivered to your inbox</span>
            </div>
          </div>
        </div>
        <div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.6)" }}>
          &copy; {new Date().getFullYear()} ShareBite Initiative. Secure Credential Recovery.
        </div>
      </div>

      {/* Right Form */}
      <div className="sb-auth-form-side">
        <div className="sb-auth-card">
          <div className="sb-auth-header">
            <div style={{ marginBottom: "16px" }}>
              <Logo size="md" />
            </div>
            <h2 className="sb-auth-title">Reset Password</h2>
            <p className="sb-auth-desc">
              Enter your registered email address and we will dispatch a secure link to reset your ShareBite credentials.
            </p>
          </div>

          {feedback && (
            <div className={`sb-alert ${isSuccess ? "sb-alert-success" : "sb-alert-error"}`}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isSuccess ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                )}
              </svg>
              <span>{feedback}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="sb-form-group">
              <label className="sb-form-label">Registered Email</label>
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

            <button
              type="submit"
              className="sb-btn sb-btn-primary"
              style={{ width: "100%", padding: "14px", fontSize: "1rem" }}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="sb-spinner" />
                  <span>Sending Link...</span>
                </>
              ) : (
                "Send Password Reset Link"
              )}
            </button>
          </form>

          <div style={{ marginTop: "28px", textAlign: "center", borderTop: "1px solid var(--sb-border)", paddingTop: "20px" }}>
            <p style={{ fontSize: "0.95rem", color: "var(--sb-text-muted)" }}>
              Remember your password?{" "}
              <Link to="/signin" style={{ color: "var(--sb-primary)", fontWeight: 700 }}>
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword
