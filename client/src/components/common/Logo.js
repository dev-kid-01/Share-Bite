import React from 'react'

const Logo = ({ size = "md", light = false, showTagline = false }) => {
  const iconSizes = {
    sm: 28,
    md: 38,
    lg: 52
  }

  const textSizes = {
    sm: "1.2rem",
    md: "1.5rem",
    lg: "2rem"
  }

  const iconDim = iconSizes[size] || 38
  const textDim = textSizes[size] || "1.5rem"

  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", userSelect: "none" }}>
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        <defs>
          <linearGradient id="logoBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#047857" />
            <stop offset="100%" stopColor="#065f46" />
          </linearGradient>
          <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
        </defs>

        {/* Rounded Container */}
        <rect width="64" height="64" rx="16" fill="url(#logoBgGrad)" />

        {/* Plate Rim */}
        <circle cx="32" cy="35" r="21" stroke="#ffffff" strokeWidth="2.5" fill="#ffffff" fillOpacity="0.12" />
        <circle cx="32" cy="35" r="15" stroke="#a7f3d0" strokeWidth="1.5" strokeDasharray="3 3" fill="none" />

        {/* Heart of Sharing */}
        <path
          d="M32 23 C32 17, 24 16, 24 22 C24 28, 32 34, 32 34 C32 34, 40 28, 40 22 C40 16, 32 17, 32 23 Z"
          fill="url(#heartGrad)"
        />

        {/* Fresh Sprouting Leaf */}
        <path
          d="M32 24 C35 18, 43 19, 44 26 C38 27, 34 26, 32 24 Z"
          fill="#34d399"
        />

        {/* Sharing Hand / Smile Curve */}
        <path
          d="M20 45 C26 49, 38 49, 44 45"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 800,
          fontSize: textDim,
          lineHeight: 1.1,
          letterSpacing: "-0.03em"
        }}>
          <span style={{ color: light ? "#ffffff" : "#065f46" }}>Share</span>
          <span style={{ color: "#f97316" }}>Bite</span>
        </div>
        {showTagline && (
          <span style={{
            fontSize: "0.72rem",
            color: light ? "rgba(255,255,255,0.75)" : "#64748b",
            fontWeight: 500,
            letterSpacing: "0.02em",
            marginTop: "2px"
          }}>
            Share Food. Spread Kindness. Reduce Waste.
          </span>
        )}
      </div>
    </div>
  )
}

export default Logo
