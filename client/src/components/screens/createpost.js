import React, { useState, useEffect } from 'react'
import { useHistory } from 'react-router-dom'
import Footer from '../common/Footer'

const CATEGORIES = ["Prepared Meals", "Bakery & Breads", "Produce & Fruit", "Pantry & Groceries"]
const DIETARY_OPTIONS = ["Vegetarian", "Vegan", "Halal", "Kosher", "Gluten-Free", "Dairy-Free", "Nut-Free"]

const PRESET_PHOTOS = [
  { label: "Bakery & Bread", url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80" },
  { label: "Warm Pasta / Meal", url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80" },
  { label: "Fresh Salad Bowl", url: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80" },
  { label: "Farm Produce", url: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=800&q=80" },
  { label: "Hearty Soup", url: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80" },
  { label: "Breakfast Pastries", url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80" }
]

const CreatePost = () => {
  const history = useHistory()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("Prepared Meals")
  const [quantity, setQuantity] = useState("Multiple Servings")
  const [expiryHours, setExpiryHours] = useState("Today by 8:00 PM")
  const [address, setAddress] = useState("")
  const [selectedDietary, setSelectedDietary] = useState(["Vegetarian"])
  const [photoUrl, setPhotoUrl] = useState(PRESET_PHOTOS[0].url)
  const [uploadFile, setUploadFile] = useState(null)
  const [uploadingImage, setUploadingImage] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const [successMsg, setSuccessMsg] = useState("")

  useEffect(() => {
    if (!localStorage.getItem("jwt")) {
      history.push("/signin")
    }
  }, [history])

  const toggleDietary = (item) => {
    if (selectedDietary.includes(item)) {
      setSelectedDietary(selectedDietary.filter(d => d !== item))
    } else {
      setSelectedDietary([...selectedDietary, item])
    }
  }

  // Handle image upload to Cloudinary with reliable data URL fallback
  const handleImageFileChange = (e) => {
    const file = e.target.files[0]
    if (!file) return

    setUploadFile(file)

    // Immediate local base64 reader so image is always available
    const reader = new FileReader()
    reader.onloadend = () => {
      setPhotoUrl(reader.result)
    }
    reader.readAsDataURL(file)

    setUploadingImage(true)
    const data = new FormData()
    data.append("file", file)
    data.append("upload_preset", "bongumusa")
    data.append("cloud_name", "dcjuakpsl")

    fetch("https://api.cloudinary.com/v1_1/dcjuakpsl/image/upload", {
      method: "POST",
      body: data
    })
      .then(res => res.json())
      .then(result => {
        setUploadingImage(false)
        if (result.url) {
          setPhotoUrl(result.url)
        }
      })
      .catch(() => {
        setUploadingImage(false)
      })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setErrorMsg("")
    setSuccessMsg("")

    if (!title.trim() || !description.trim()) {
      setErrorMsg("Please provide both a food title and description.")
      return
    }

    if (!photoUrl) {
      setErrorMsg("Please select or upload a food photo.")
      return
    }

    setSubmitting(true)

    const dietaryString = selectedDietary.length > 0 ? selectedDietary.join(", ") : "None"

    fetch("/createpost", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + localStorage.getItem("jwt")
      },
      body: JSON.stringify({
        title: title.trim(),
        description: description.trim(),
        category,
        quantity: quantity.trim() || "Multiple Servings",
        expiryHours: expiryHours.trim() || "Today",
        address: address.trim() || "Local Pickup Area",
        dietaryRestrict: dietaryString,
        photo: photoUrl
      })
    })
      .then(res => res.json())
      .then(data => {
        setSubmitting(false)
        if (data.error) {
          setErrorMsg(data.error)
        } else {
          setSuccessMsg("Food listing posted successfully! Redirecting to feed...")
          setTimeout(() => {
            history.push("/feed")
          }, 800)
        }
      })
      .catch(err => {
        setSubmitting(false)
        setErrorMsg("Failed to connect to the server. Please try again.")
      })
  }

  return (
    <div style={{ backgroundColor: "var(--sb-bg-alt)", minHeight: "calc(100vh - 76px)", padding: "40px 16px" }}>
      <div className="sb-container-narrow">
        <div className="sb-card" style={{ padding: "40px 36px" }}>
          {/* Header */}
          <div style={{ marginBottom: "32px", borderBottom: "1px solid var(--sb-border)", paddingBottom: "24px" }}>
            <span className="sb-badge sb-badge-green" style={{ marginBottom: "8px" }}>
              Share Surplus Food
            </span>
            <h1 style={{ fontSize: "2rem", fontWeight: 800, color: "var(--sb-text-dark)", marginBottom: "6px" }}>
              Post a Food Donation
            </h1>
            <p style={{ color: "var(--sb-text-muted)", fontSize: "0.95rem" }}>
              Help your local community by listing prepared food, bakery goods, or fresh produce ready for rescue.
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
            {/* Title */}
            <div className="sb-form-group">
              <label className="sb-form-label">Food Title</label>
              <input
                type="text"
                className="sb-input"
                placeholder="e.g. 15 Trays of Vegetable Lasagna & Garlic Rolls"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            {/* Category & Quantity in 2 Cols */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div className="sb-form-group">
                <label className="sb-form-label">Food Category</label>
                <select
                  className="sb-input sb-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="sb-form-group">
                <label className="sb-form-label">Quantity / Volume</label>
                <input
                  type="text"
                  className="sb-input"
                  placeholder="e.g. 12 Boxed Meals, 4 Loaves"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Expiry & Pickup Address in 2 Cols */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div className="sb-form-group">
                <label className="sb-form-label">Best Before / Expiry Window</label>
                <input
                  type="text"
                  className="sb-input"
                  placeholder="e.g. Today by 8:00 PM or Within 4 hours"
                  value={expiryHours}
                  onChange={(e) => setExpiryHours(e.target.value)}
                  required
                />
              </div>

              <div className="sb-form-group">
                <label className="sb-form-label">Pickup Location / Address</label>
                <input
                  type="text"
                  className="sb-input"
                  placeholder="e.g. 450 Pine Ave (Rear Kitchen Door)"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Description */}
            <div className="sb-form-group">
              <label className="sb-form-label">Description & Pickup Instructions</label>
              <textarea
                className="sb-input sb-textarea"
                placeholder="Describe packaging, temperature, reheating directions, and where to meet..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="4"
                required
              />
            </div>

            {/* Dietary Restrictions Tags */}
            <div className="sb-form-group">
              <label className="sb-form-label">Dietary & Allergen Tags</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "6px" }}>
                {DIETARY_OPTIONS.map(opt => {
                  const isSelected = selectedDietary.includes(opt)
                  return (
                    <button
                      type="button"
                      key={opt}
                      onClick={() => toggleDietary(opt)}
                      style={{
                        padding: "6px 14px",
                        borderRadius: "var(--sb-radius-full)",
                        border: "1.5px solid",
                        borderColor: isSelected ? "var(--sb-primary)" : "var(--sb-border)",
                        backgroundColor: isSelected ? "var(--sb-primary-light)" : "#ffffff",
                        color: isSelected ? "var(--sb-primary)" : "var(--sb-text-body)",
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        cursor: "pointer",
                        transition: "var(--sb-transition)"
                      }}
                    >
                      {isSelected ? "✓ " : "+ "}{opt}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Food Image Selection */}
            <div className="sb-form-group">
              <label className="sb-form-label">Food Image</label>
              <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", flexWrap: "wrap", marginBottom: "16px" }}>
                {/* Image Preview */}
                <div style={{ width: "160px", height: "120px", borderRadius: "var(--sb-radius-md)", overflow: "hidden", border: "2px solid var(--sb-border)", position: "relative" }}>
                  <img src={photoUrl} alt="Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  {uploadingImage && (
                    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span className="sb-spinner" />
                    </div>
                  )}
                </div>

                {/* Upload Action */}
                <div style={{ flex: 1, minWidth: "240px" }}>
                  <p style={{ fontSize: "0.85rem", color: "var(--sb-text-muted)", marginBottom: "8px" }}>
                    Upload your own photo or choose a quick preset below:
                  </p>
                  <label className="sb-btn sb-btn-outline sb-btn-sm" style={{ cursor: "pointer", display: "inline-flex" }}>
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Choose Photo File
                    <input type="file" accept="image/*" onChange={handleImageFileChange} style={{ display: "none" }} />
                  </label>
                  {uploadFile && <span style={{ marginLeft: "10px", fontSize: "0.8rem", color: "var(--sb-text-muted)" }}>{uploadFile.name}</span>}
                </div>
              </div>

              {/* Presets */}
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {PRESET_PHOTOS.map(p => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setPhotoUrl(p.url)}
                    style={{
                      padding: "4px 10px",
                      borderRadius: "var(--sb-radius-sm)",
                      border: "1px solid",
                      borderColor: photoUrl === p.url ? "var(--sb-primary)" : "var(--sb-border)",
                      backgroundColor: photoUrl === p.url ? "var(--sb-primary-light)" : "var(--sb-bg-alt)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      color: photoUrl === p.url ? "var(--sb-primary)" : "var(--sb-text-muted)"
                    }}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div style={{ marginTop: "32px", display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              <button
                type="button"
                className="sb-btn sb-btn-outline"
                onClick={() => history.push("/feed")}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="sb-btn sb-btn-primary sb-btn-lg"
                disabled={submitting || uploadingImage}
              >
                {submitting ? (
                  <>
                    <span className="sb-spinner" />
                    <span>Sharing Food...</span>
                  </>
                ) : (
                  "Publish Food Donation"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default CreatePost
