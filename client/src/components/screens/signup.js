import React, { useState, useContext } from 'react'
import { Link, useHistory } from 'react-router-dom'
import { usercontext } from '../../App'
import Logo from '../common/Logo'
import Modal from '../common/Modal'

const Signup = () => {
  const { dispatch } = useContext(usercontext)
  const history = useHistory()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [role, setRole] = useState("donor")
  const [agreeTerms, setAgreeTerms] = useState(false)

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const [successMsg, setSuccessMsg] = useState("")
  const [showTermsModal, setShowTermsModal] = useState(false)

  // Password strength calculation
  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: "None", class: "" }
    let score = 0
    if (pass.length >= 6) score += 1
    if (pass.length >= 10) score += 1
    if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) score += 1
    if (/[0-9]/.test(pass) || /[^A-Za-z0-9]/.test(pass)) score += 1

    if (score === 1) return { score, label: "Weak", class: "weak" }
    if (score === 2) return { score, label: "Fair", class: "fair" }
    if (score === 3) return { score, label: "Good", class: "good" }
    if (score >= 4) return { score, label: "Strong", class: "strong" }
    return { score: 0, label: "Too Short", class: "weak" }
  }

  const strength = getPasswordStrength(password)

  const handleSubmit = (e) => {
    e.preventDefault()
    setErrorMsg("")
    setSuccessMsg("")

    if (!name.trim()) {
      setErrorMsg("Please enter your full name or business name.")
      return
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.")
      return
    }

    if (phone.trim() && !/^[+0-9\s\-()]{7,20}$/.test(phone.trim())) {
      setErrorMsg("Please enter a valid phone number (digits and standard formatting).")
      return
    }

    if (password.length < 6) {
      setErrorMsg("Password must contain at least 6 characters.")
      return
    }

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match. Please re-enter them carefully.")
      return
    }

    if (!agreeTerms) {
      setErrorMsg("Please accept the Terms & Conditions and Food Safety Guidelines to register.")
      return
    }

    setLoading(true)

    fetch("/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
        role
      })
    })
      .then(res => res.json())
      .then(data => {
        setLoading(false)
        if (data.error) {
          setErrorMsg(data.error)
        } else {
          setSuccessMsg("Account created successfully! Welcome to ShareBite.")
          if (data.token && data.user) {
            localStorage.setItem("jwt", data.token)
            localStorage.setItem("user", JSON.stringify(data.user))
            dispatch({ type: "USER", payload: data.user })
          }
          setTimeout(() => {
            history.push("/feed")
          }, 700)
        }
      })
      .catch(err => {
        setLoading(false)
        setErrorMsg("Network error occurred during registration. Please try again.")
      })
  }

  return (
    <div style={{ backgroundColor: "var(--sb-bg-alt)", minHeight: "calc(100vh - 76px)", padding: "50px 16px" }}>
      <div className="sb-container-narrow">
        <div className="sb-card" style={{ padding: "40px 36px", maxWidth: "620px", margin: "0 auto" }}>
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <div style={{ display: "inline-block", marginBottom: "16px" }}>
              <Logo size="md" />
            </div>
            <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "8px" }}>
              Join the ShareBite Community
            </h1>
            <p style={{ color: "var(--sb-text-muted)", fontSize: "0.95rem" }}>
              Connect with local food donors, rescue fresh surplus, and nourish your neighborhood.
            </p>
          </div>

          {/* Error & Success Alerts */}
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
            {/* Account Type Selector */}
            <div className="sb-form-group">
              <label className="sb-form-label">Select Your Account Type</label>
              <div className="sb-role-grid">
                {/* Food Donor */}
                <div
                  className={`sb-role-card ${role === "donor" ? "selected" : ""}`}
                  onClick={() => setRole("donor")}
                >
                  <div className="sb-role-icon"><span role="img" aria-label="donor broccoli">🥦</span></div>
                  <div className="sb-role-title">Food Donor</div>
                  <div className="sb-role-subtitle">Baker, Restaurant, Caterer, or Individual</div>
                </div>

                {/* Food Receiver */}
                <div
                  className={`sb-role-card ${role === "receiver" ? "selected" : ""}`}
                  onClick={() => setRole("receiver")}
                >
                  <div className="sb-role-icon"><span role="img" aria-label="receiver dining plate">🍽️</span></div>
                  <div className="sb-role-title">Food Receiver</div>
                  <div className="sb-role-subtitle">Student, Family, or Community Member</div>
                </div>

                {/* Organization / NGO */}
                <div
                  className={`sb-role-card ${role === "organization" ? "selected" : ""}`}
                  onClick={() => setRole("organization")}
                >
                  <div className="sb-role-icon"><span role="img" aria-label="organization office building">🏢</span></div>
                  <div className="sb-role-title">Organization / NGO</div>
                  <div className="sb-role-subtitle">Shelter, Food Bank, or Charity</div>
                </div>
              </div>
            </div>

            {/* Full Name */}
            <div className="sb-form-group">
              <label className="sb-form-label">Full Name or Business Name</label>
              <div className="sb-input-wrapper">
                <span className="sb-input-icon">
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </span>
                <input
                  type="text"
                  className="sb-input sb-input-with-icon"
                  placeholder="e.g. Maya Lin or Harvest Bakery"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Email Address */}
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

            {/* Phone Number */}
            <div className="sb-form-group">
              <label className="sb-form-label">
                Phone Number <span style={{ fontWeight: 400, color: "var(--sb-text-muted)" }}>(for pickup coordination)</span>
              </label>
              <div className="sb-input-wrapper">
                <span className="sb-input-icon">
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </span>
                <input
                  type="tel"
                  className="sb-input sb-input-with-icon"
                  placeholder="+1 (555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            {/* Password */}
            <div className="sb-form-group">
              <label className="sb-form-label">Create Password</label>
              <div className="sb-input-wrapper">
                <span className="sb-input-icon">
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  className="sb-input sb-input-with-icon sb-input-with-action"
                  placeholder="Min. 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="sb-input-action"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>

              {/* Password Strength Indicator */}
              {password && (
                <div>
                  <div className="sb-strength-meter">
                    <div className={`sb-strength-bar ${strength.score >= 1 ? strength.class : ""}`} />
                    <div className={`sb-strength-bar ${strength.score >= 2 ? strength.class : ""}`} />
                    <div className={`sb-strength-bar ${strength.score >= 3 ? strength.class : ""}`} />
                    <div className={`sb-strength-bar ${strength.score >= 4 ? strength.class : ""}`} />
                  </div>
                  <span className="sb-strength-text">
                    Password strength: <strong>{strength.label}</strong>
                  </span>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="sb-form-group">
              <label className="sb-form-label">Confirm Password</label>
              <div className="sb-input-wrapper">
                <span className="sb-input-icon">
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </span>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  className="sb-input sb-input-with-icon sb-input-with-action"
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="sb-input-action"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
              {confirmPassword && password !== confirmPassword && (
                <span style={{ fontSize: "0.8rem", color: "#ef4444", marginTop: "4px", display: "block" }}>
                  Passwords do not match yet.
                </span>
              )}
            </div>

            {/* Terms and Conditions */}
            <div style={{ marginBottom: "26px" }}>
              <label className="sb-checkbox-label">
                <input
                  type="checkbox"
                  className="sb-checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  required
                />
                <span>
                  I agree to the{" "}
                  <button
                    type="button"
                    onClick={() => setShowTermsModal(true)}
                    style={{ background: "none", border: "none", padding: 0, color: "var(--sb-primary)", fontWeight: 600, textDecoration: "underline", cursor: "pointer" }}
                  >
                    ShareBite Terms & Conditions
                  </button>{" "}
                  and adhere to Community Food Safety Standards.
                </span>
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
                  <span>Creating Your Account...</span>
                </>
              ) : (
                "Create Free Account"
              )}
            </button>
          </form>

          {/* Already have an account */}
          <div style={{ marginTop: "28px", textAlign: "center", borderTop: "1px solid var(--sb-border)", paddingTop: "20px" }}>
            <p style={{ fontSize: "0.95rem", color: "var(--sb-text-muted)" }}>
              Already registered on ShareBite?{" "}
              <Link to="/signin" style={{ color: "var(--sb-primary)", fontWeight: 700 }}>
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Terms Modal */}
      <Modal isOpen={showTermsModal} onClose={() => setShowTermsModal(false)} title="ShareBite Terms & Conditions">
        <div style={{ fontSize: "0.95rem", color: "var(--sb-text-body)", lineHeight: 1.7 }}>
          <p style={{ marginBottom: "12px" }}>
            By registering on ShareBite, you join a compassionate network dedicated to eliminating food waste and feeding local communities.
          </p>
          <h4 style={{ fontSize: "1rem", fontWeight: 700, margin: "14px 0 6px", color: "var(--sb-text-dark)" }}>Food Safety Standards</h4>
          <p style={{ marginBottom: "12px" }}>
            All shared food must be wholesome, correctly packaged, and safely preserved according to standard temperature regulations.
          </p>
          <h4 style={{ fontSize: "1rem", fontWeight: 700, margin: "14px 0 6px", color: "var(--sb-text-dark)" }}>Zero Commercial Resale</h4>
          <p>
            Food received via ShareBite is strictly for direct charitable use or personal consumption and may not be sold or monetized.
          </p>
          <div style={{ marginTop: "20px", textAlign: "right" }}>
            <button
              className="sb-btn sb-btn-primary"
              onClick={() => {
                setAgreeTerms(true)
                setShowTermsModal(false)
              }}
            >
              Accept Terms
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default Signup
