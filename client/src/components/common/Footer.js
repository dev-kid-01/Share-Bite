import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import Modal from './Modal'

const Footer = () => {
  const [showTerms, setShowTerms] = useState(false)
  const [showPrivacy, setShowPrivacy] = useState(false)

  return (
    <footer className="sb-footer">
      <div className="sb-container">
        <div className="sb-footer-grid">
          {/* Brand Column */}
          <div>
            <Logo size="md" light showTagline />
            <p className="sb-footer-brand-desc">
              ShareBite connects restaurants, bakeries, caterers, and caring neighbors to rescue excess fresh food, feed local communities, and eliminate food waste sustainably.
            </p>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="sb-footer-heading">Platform</h4>
            <ul className="sb-footer-links">
              <li><Link to="/" className="sb-footer-link">Home</Link></li>
              <li><Link to="/guestfeed" className="sb-footer-link">Available Food</Link></li>
              <li><a href="/#how-it-works" className="sb-footer-link">How It Works</a></li>
              <li><a href="/#about" className="sb-footer-link">About Us</a></li>
              <li><Link to="/signup" className="sb-footer-link">Become a Donor</Link></li>
            </ul>
          </div>

          {/* Community & Impact */}
          <div>
            <h4 className="sb-footer-heading">Community</h4>
            <ul className="sb-footer-links">
              <li><a href="/#why-sharebite" className="sb-footer-link">Why ShareBite</a></li>
              <li><a href="/#impact" className="sb-footer-link">Impact Metrics</a></li>
              <li><Link to="/signup" className="sb-footer-link">For Non-Profits</Link></li>
              <li><a href="#contact" className="sb-footer-link">Community Guidelines</a></li>
              <li><a href="mailto:support@sharebite.org" className="sb-footer-link">Partner With Us</a></li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div id="contact">
            <h4 className="sb-footer-heading">Contact & Support</h4>
            <ul className="sb-footer-links">
              <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#10b981">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:support@sharebite.org" className="sb-footer-link">support@sharebite.org</a>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#10b981">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span style={{ color: "#94a3b8" }}>+1 (800) 555-BITE</span>
              </li>
              <li>
                <button
                  onClick={() => setShowPrivacy(true)}
                  style={{ background: "none", border: "none", padding: 0, cursor: "pointer" }}
                  className="sb-footer-link"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => setShowTerms(true)}
                  style={{ background: "none", border: "none", padding: 0, cursor: "pointer" }}
                  className="sb-footer-link"
                >
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="sb-footer-bottom">
          <div>
            &copy; {new Date().getFullYear()} ShareBite Initiative. All rights reserved. Share Food. Spread Kindness. Reduce Waste.
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span style={{ color: "#64748b" }}>Safe Food Handling Certified</span>
            <span style={{ color: "#10b981" }}>• Zero Hunger Mission</span>
          </div>
        </div>
      </div>

      {/* Terms Modal */}
      <Modal isOpen={showTerms} onClose={() => setShowTerms(false)} title="ShareBite Terms & Conditions">
        <div style={{ fontSize: "0.95rem", color: "var(--sb-text-body)", lineHeight: 1.7 }}>
          <p style={{ marginBottom: "14px" }}>
            Welcome to ShareBite. By participating in our community food-sharing platform, you agree to uphold our principles of mutual respect, safety, and kindness.
          </p>
          <h4 style={{ fontSize: "1.1rem", fontWeight: 700, margin: "16px 0 8px", color: "var(--sb-text-dark)" }}>1. Food Safety & Responsibility</h4>
          <p style={{ marginBottom: "14px" }}>
            Food donors warrant that all shared food items have been handled, stored, and packaged in compliance with standard food hygiene best practices. Food must be wholesome and safe for consumption at the time of posting.
          </p>
          <h4 style={{ fontSize: "1.1rem", fontWeight: 700, margin: "16px 0 8px", color: "var(--sb-text-dark)" }}>2. Gratuitous & Non-Commercial Nature</h4>
          <p style={{ marginBottom: "14px" }}>
            All food shared on ShareBite is strictly offered free of charge. Reselling, charging fees, or exchanging claimed food for monetary gain is strictly prohibited and subject to immediate suspension.
          </p>
          <h4 style={{ fontSize: "1.1rem", fontWeight: 700, margin: "16px 0 8px", color: "var(--sb-text-dark)" }}>3. Respectful Pickup & Hand-offs</h4>
          <p>
            Receivers and donors are expected to communicate promptly, arrive at agreed pickup windows, and adhere to pickup notes provided in listing details.
          </p>
          <div style={{ marginTop: "24px", textAlign: "right" }}>
            <button className="sb-btn sb-btn-primary" onClick={() => setShowTerms(false)}>I Understand</button>
          </div>
        </div>
      </Modal>

      {/* Privacy Policy Modal */}
      <Modal isOpen={showPrivacy} onClose={() => setShowPrivacy(false)} title="ShareBite Privacy Policy">
        <div style={{ fontSize: "0.95rem", color: "var(--sb-text-body)", lineHeight: 1.7 }}>
          <p style={{ marginBottom: "14px" }}>
            At ShareBite, your privacy is paramount. We only collect the minimal personal information required to safely coordinate food sharing between donors and receivers.
          </p>
          <h4 style={{ fontSize: "1.1rem", fontWeight: 700, margin: "16px 0 8px", color: "var(--sb-text-dark)" }}>1. Information We Collect</h4>
          <p style={{ marginBottom: "14px" }}>
            We store your name, email, account type, and optional phone number. We never sell or monetize your contact information or personal data to third-party advertisers.
          </p>
          <h4 style={{ fontSize: "1.1rem", fontWeight: 700, margin: "16px 0 8px", color: "var(--sb-text-dark)" }}>2. Public vs. Private Details</h4>
          <p style={{ marginBottom: "14px" }}>
            Public listings show your public donor profile name, general pickup neighborhood, and listing photo. Contact information such as phone numbers is only shared with verified, logged-in community members when coordinating pickups.
          </p>
          <h4 style={{ fontSize: "1.1rem", fontWeight: 700, margin: "16px 0 8px", color: "var(--sb-text-dark)" }}>3. Secure Password Encryption</h4>
          <p>
            All passwords are irreversibly hashed using industry-standard bcrypt before being stored in the database.
          </p>
          <div style={{ marginTop: "24px", textAlign: "right" }}>
            <button className="sb-btn sb-btn-primary" onClick={() => setShowPrivacy(false)}>Close</button>
          </div>
        </div>
      </Modal>
    </footer>
  )
}

export default Footer
