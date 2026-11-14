import React, { useContext, useState, useEffect } from 'react'
import { Link, useLocation, useHistory } from 'react-router-dom'
import { usercontext } from '../App'
import Logo from './common/Logo'

const NavBar = () => {
  const { state, dispatch } = useContext(usercontext)
  const location = useLocation()
  const history = useHistory()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Handle hash scrolling on route change
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "")
      const element = document.getElementById(id)
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" })
        }, 150)
      }
    }
  }, [location])

  // Close mobile drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [mobileMenuOpen])

  const handleLogout = () => {
    localStorage.removeItem("jwt")
    localStorage.removeItem("user")
    dispatch({ type: "CLEAR" })
    setMobileMenuOpen(false)
    history.push("/signin")
  }

  const isActive = (path) => {
    return location.pathname === path ? "active" : ""
  }

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  const navigateToSection = (sectionId) => {
    closeMobileMenu()
    if (location.pathname === "/") {
      const el = document.getElementById(sectionId)
      if (el) {
        el.scrollIntoView({ behavior: "smooth" })
      }
    } else {
      history.push(`/#${sectionId}`)
    }
  }

  return (
    <header className="sb-navbar-wrapper">
      <div className="sb-container">
        <nav className="sb-navbar">
          {/* Brand Logo */}
          <Link to="/" className="sb-brand-link" onClick={closeMobileMenu}>
            <Logo size="md" />
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="sb-nav-links">
            <li>
              <Link to="/" className={`sb-nav-link ${isActive('/')}`}>
                Home
              </Link>
            </li>
            <li>
              <button
                type="button"
                className="sb-nav-link"
                style={{ background: "none", border: "none", cursor: "pointer" }}
                onClick={() => navigateToSection('about')}
              >
                About Us
              </button>
            </li>
            <li>
              <button
                type="button"
                className="sb-nav-link"
                style={{ background: "none", border: "none", cursor: "pointer" }}
                onClick={() => navigateToSection('how-it-works')}
              >
                How It Works
              </button>
            </li>
            <li>
              <Link
                to={state ? "/feed" : "/guestfeed"}
                className={`sb-nav-link ${isActive('/feed') || isActive('/guestfeed')}`}
              >
                Available Food
              </Link>
            </li>
            <li>
              <button
                type="button"
                className="sb-nav-link"
                style={{ background: "none", border: "none", cursor: "pointer" }}
                onClick={() => navigateToSection('contact')}
              >
                Contact
              </button>
            </li>
          </ul>

          {/* Desktop Right Actions */}
          <div className="sb-nav-actions">
            {state ? (
              <div className="sb-user-menu">
                <Link
                  to="/createpost"
                  className="sb-btn sb-btn-accent sb-btn-sm"
                  title="Share surplus food"
                >
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                  Share Food
                </Link>

                <Link
                  to="/profile"
                  className={`sb-nav-link ${isActive('/profile')}`}
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <img
                    src={state.pic || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80"}
                    alt={state.name || "Profile"}
                    className="sb-user-avatar"
                  />
                  <div style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
                    <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--sb-text-dark)", lineHeight: 1.2 }}>
                      {state.name ? state.name.split(" ")[0] : "Account"}
                    </span>
                    <span className="sb-badge sb-badge-green" style={{ fontSize: "0.62rem", padding: "1px 6px" }}>
                      {state.role || "donor"}
                    </span>
                  </div>
                </Link>

                <button
                  onClick={handleLogout}
                  className="sb-btn sb-btn-outline sb-btn-sm"
                  title="Sign out of your account"
                >
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Sign Out
                </button>
              </div>
            ) : (
              <>
                <Link to="/signin" className={`sb-nav-link ${isActive('/signin')}`}>
                  Sign In
                </Link>
                <Link to="/signup" className="sb-btn sb-btn-primary sb-btn-sm">
                  Create Account
                </Link>
              </>
            )}
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            className="sb-hamburger-btn"
            onClick={toggleMobileMenu}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sb-mobile-menu open">
          <Link to="/" className={`sb-nav-link ${isActive('/')}`} onClick={closeMobileMenu}>
            Home
          </Link>
          <button
            type="button"
            className="sb-nav-link"
            style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
            onClick={() => navigateToSection('about')}
          >
            About Us
          </button>
          <button
            type="button"
            className="sb-nav-link"
            style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
            onClick={() => navigateToSection('how-it-works')}
          >
            How It Works
          </button>
          <Link
            to={state ? "/feed" : "/guestfeed"}
            className={`sb-nav-link ${isActive('/feed') || isActive('/guestfeed')}`}
            onClick={closeMobileMenu}
          >
            Available Food
          </Link>
          <button
            type="button"
            className="sb-nav-link"
            style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
            onClick={() => navigateToSection('contact')}
          >
            Contact
          </button>

          <div style={{ height: "1px", background: "var(--sb-border)", margin: "8px 0" }} />

          {state ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <Link to="/profile" className="sb-nav-link" onClick={closeMobileMenu} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <img
                  src={state.pic || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80"}
                  alt="Profile"
                  style={{ width: "32px", height: "32px", borderRadius: "50%", objectFit: "cover" }}
                />
                <span>Profile ({state.name})</span>
              </Link>
              <Link to="/createpost" className="sb-btn sb-btn-accent" onClick={closeMobileMenu}>
                Share Food
              </Link>
              <button onClick={handleLogout} className="sb-btn sb-btn-outline">
                Sign Out
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <Link to="/signin" className="sb-btn sb-btn-outline" onClick={closeMobileMenu}>
                Sign In
              </Link>
              <Link to="/signup" className="sb-btn sb-btn-primary" onClick={closeMobileMenu}>
                Create Account
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  )
}

export default NavBar
