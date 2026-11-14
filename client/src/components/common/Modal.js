import React, { useEffect } from 'react'

const Modal = ({ isOpen, onClose, title, children, maxWidth = "560px" }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose()
      }
    }
    if (isOpen) {
      document.body.style.overflow = "hidden"
      window.addEventListener("keydown", handleKeyDown)
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="sb-modal-backdrop" onClick={onClose}>
      <div
        className="sb-modal-content"
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="sb-modal-close" onClick={onClose} aria-label="Close modal">
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        {title && (
          <h3 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "20px", color: "var(--sb-text-dark)", paddingRight: "30px" }}>
            {title}
          </h3>
        )}
        {children}
      </div>
    </div>
  )
}

export default Modal
