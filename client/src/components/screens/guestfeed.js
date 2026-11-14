import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Modal from '../common/Modal'
import Footer from '../common/Footer'

const CATEGORIES = ["All", "Prepared Meals", "Bakery & Breads", "Produce & Fruit", "Pantry & Groceries"]
const DIETARY_FILTERS = ["All", "Vegetarian", "Vegan", "Halal", "Gluten-Free", "Dairy-Free"]

const GuestFeed = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedDietary, setSelectedDietary] = useState("All")
  const [selectedPost, setSelectedPost] = useState(null)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [modalActionName, setModalActionName] = useState("claim this food")

  useEffect(() => {
    fetch('/guestfeed')
      .then(res => res.json())
      .then(result => {
        setLoading(false)
        if (result.posts) {
          setData(result.posts)
        }
      })
      .catch(err => {
        setLoading(false)
        console.error("Error fetching guest feed:", err)
      })
  }, [])

  // Filter and search logic
  const filteredPosts = data.filter(item => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.address && item.address.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.author && item.author.name && item.author.name.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesCategory =
      selectedCategory === "All" ||
      (item.category && item.category.toLowerCase() === selectedCategory.toLowerCase())

    const matchesDietary =
      selectedDietary === "All" ||
      (item.dietaryRestrict && item.dietaryRestrict.toLowerCase().includes(selectedDietary.toLowerCase()))

    return matchesSearch && matchesCategory && matchesDietary
  })

  const triggerProtectedAction = (actionName = "claim this food") => {
    setModalActionName(actionName)
    setSelectedPost(null)
    setShowAuthModal(true)
  }

  return (
    <div style={{ backgroundColor: "var(--sb-bg-alt)", minHeight: "calc(100vh - 76px)", display: "flex", flexDirection: "column" }}>
      {/* Top Banner */}
      <div style={{ backgroundColor: "#ffffff", borderBottom: "1px solid var(--sb-border)", padding: "40px 0" }}>
        <div className="sb-container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "20px" }}>
            <div>
              <span className="sb-badge sb-badge-green" style={{ marginBottom: "10px" }}>
                Public Food Directory
              </span>
              <h1 style={{ fontSize: "2.4rem", fontWeight: 800, color: "var(--sb-text-dark)", marginBottom: "8px" }}>
                Available Food in Your Community
              </h1>
              <p style={{ color: "var(--sb-text-muted)", fontSize: "1.05rem" }}>
                Browse wholesome meals, baked items, and produce rescued from local donors.
              </p>
            </div>

            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <button
                className="sb-btn sb-btn-accent"
                onClick={() => triggerProtectedAction("post a food donation")}
              >
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
                Post Surplus Food
              </button>
              <Link to="/signin" className="sb-btn sb-btn-outline">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content & Filter Bar */}
      <div className="sb-container" style={{ padding: "40px 24px", flex: 1 }}>
        <div className="sb-filter-bar">
          {/* Category Filter Pills */}
          <div className="sb-filter-pills">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`sb-filter-pill ${selectedCategory === cat ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box & Dietary Selector */}
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
            <div className="sb-input-wrapper sb-search-box">
              <span className="sb-input-icon">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                type="text"
                className="sb-input sb-input-with-icon"
                placeholder="Search food, location, donor..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              className="sb-input sb-select"
              style={{ width: "auto", minWidth: "160px" }}
              value={selectedDietary}
              onChange={(e) => setSelectedDietary(e.target.value)}
            >
              <option value="All">Dietary: All</option>
              {DIETARY_FILTERS.filter(d => d !== "All").map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Listings Grid */}
        {loading ? (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <span className="sb-spinner sb-spinner-emerald" style={{ width: "40px", height: "40px" }} />
            <p style={{ marginTop: "16px", color: "var(--sb-text-muted)" }}>Loading food listings...</p>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="sb-card" style={{ padding: "60px 20px", textAlign: "center", maxWidth: "600px", margin: "40px auto" }}>
            <div style={{ fontSize: "3rem", marginBottom: "16px" }}><span role="img" aria-label="meal pot">🍲</span></div>
            <h3 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "8px" }}>No Food Listings Found</h3>
            <p style={{ color: "var(--sb-text-muted)", marginBottom: "20px" }}>
              {searchQuery || selectedCategory !== "All" || selectedDietary !== "All"
                ? "Try adjusting your search criteria or filters to find more available meals."
                : "There are currently no active postings in this area. Check back soon or share food yourself!"}
            </p>
            <button
              className="sb-btn sb-btn-secondary"
              onClick={() => {
                setSearchQuery("")
                setSelectedCategory("All")
                setSelectedDietary("All")
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="sb-cards-grid">
            {filteredPosts.map(item => (
              <div className="sb-food-card" key={item._id}>
                <div className="sb-food-card-img-wrap">
                  <img src={item.photo} alt={item.title} className="sb-food-card-img" />
                  <div className="sb-food-card-status-badge">
                    <span className={`sb-badge ${item.status === "claimed" ? "sb-badge-gray" : "sb-badge-green"}`}>
                      {item.status === "claimed" ? "Claimed" : "Available"}
                    </span>
                  </div>
                  <div className="sb-food-card-category-badge">
                    <span className="sb-badge sb-badge-blue">
                      {item.category || "Prepared Meals"}
                    </span>
                  </div>
                </div>

                <div className="sb-food-card-body">
                  <h3 className="sb-food-card-title">{item.title}</h3>
                  <p className="sb-food-card-desc">{item.description}</p>

                  <div className="sb-food-card-meta">
                    <div className="sb-food-card-meta-item">
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{item.address || "Local Pickup Area"}</span>
                    </div>

                    <div className="sb-food-card-meta-item">
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Expiry: {item.expiryHours || "Today"}</span>
                    </div>

                    <div className="sb-food-card-meta-item">
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Dietary: {item.dietaryRestrict || "None"}</span>
                    </div>
                  </div>

                  <div className="sb-food-card-footer">
                    <div className="sb-donor-mini">
                      <img
                        src={item.author && item.author.pic ? item.author.pic : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80"}
                        alt="Donor"
                        className="sb-donor-mini-pic"
                      />
                      <span className="sb-donor-mini-name">
                        {item.author ? item.author.name : "Verified Donor"}
                      </span>
                    </div>

                    <button
                      className="sb-btn sb-btn-secondary sb-btn-sm"
                      onClick={() => setSelectedPost(item)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Guest Food Details Modal */}
      <Modal
        isOpen={!!selectedPost}
        onClose={() => setSelectedPost(null)}
        title={selectedPost ? selectedPost.title : "Food Details"}
      >
        {selectedPost && (
          <div>
            <img
              src={selectedPost.photo}
              alt={selectedPost.title}
              style={{ width: "100%", height: "240px", objectFit: "cover", borderRadius: "var(--sb-radius-lg)", marginBottom: "20px" }}
            />

            <div style={{ display: "flex", gap: "8px", marginBottom: "14px", flexWrap: "wrap" }}>
              <span className={`sb-badge ${selectedPost.status === "claimed" ? "sb-badge-gray" : "sb-badge-green"}`}>
                {selectedPost.status === "claimed" ? "Claimed" : "Available Now"}
              </span>
              <span className="sb-badge sb-badge-blue">{selectedPost.category || "Prepared Meals"}</span>
              <span className="sb-badge sb-badge-orange">Allergens: {selectedPost.dietaryRestrict || "None"}</span>
            </div>

            <p style={{ fontSize: "1rem", color: "var(--sb-text-body)", marginBottom: "20px", lineHeight: 1.6 }}>
              {selectedPost.description}
            </p>

            <div style={{ background: "var(--sb-bg-alt)", padding: "16px", borderRadius: "var(--sb-radius-md)", marginBottom: "24px" }}>
              <div style={{ fontSize: "0.9rem", marginBottom: "8px", color: "var(--sb-text-dark)", fontWeight: 600 }}>
                <span role="img" aria-label="pin">📍</span> Pickup Neighborhood: <span style={{ fontWeight: 400, color: "var(--sb-text-muted)" }}>{selectedPost.address || "Local Pickup Area"}</span>
              </div>
              <div style={{ fontSize: "0.9rem", marginBottom: "8px", color: "var(--sb-text-dark)", fontWeight: 600 }}>
                <span role="img" aria-label="package">📦</span> Quantity / Servings: <span style={{ fontWeight: 400, color: "var(--sb-text-muted)" }}>{selectedPost.quantity || "Multiple Servings"}</span>
              </div>
              <div style={{ fontSize: "0.9rem", color: "var(--sb-text-dark)", fontWeight: 600 }}>
                <span role="img" aria-label="clock">⏰</span> Best Before: <span style={{ fontWeight: 400, color: "var(--sb-text-muted)" }}>{selectedPost.expiryHours || "Today"}</span>
              </div>
            </div>

            <div style={{
              background: "#fff7ed",
              border: "1px solid #fed7aa",
              padding: "12px 16px",
              borderRadius: "var(--sb-radius-md)",
              fontSize: "0.85rem",
              color: "#9a3412",
              marginBottom: "20px",
              display: "flex",
              alignItems: "center",
              gap: "10px"
            }}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ flexShrink: 0 }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Donor direct phone numbers and exact address instructions require a verified ShareBite account.</span>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <img
                  src={selectedPost.author && selectedPost.author.pic ? selectedPost.author.pic : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80"}
                  alt="Donor"
                  style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover" }}
                />
                <div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 700 }}>
                    {selectedPost.author ? selectedPost.author.name : "Verified Donor"}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--sb-text-muted)" }}>
                    Verified Donor
                  </div>
                </div>
              </div>

              <button
                className="sb-btn sb-btn-primary"
                onClick={() => triggerProtectedAction("claim this meal")}
              >
                Claim This Food
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Guest Authentication Prompt Modal */}
      <Modal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        title="Account Required"
        maxWidth="480px"
      >
        <div style={{ textAlign: "center", padding: "10px 0" }}>
          <div style={{
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            background: "var(--sb-primary-light)",
            color: "var(--sb-primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 16px"
          }}>
            <svg width="30" height="30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>

          <h4 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "8px" }}>
            Please Sign In to Proceed
          </h4>

          <p style={{ color: "var(--sb-text-body)", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "24px" }}>
            To <strong>{modalActionName}</strong> and protect community food safety, please sign in or create a free ShareBite account.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <Link to="/signin" className="sb-btn sb-btn-primary" onClick={() => setShowAuthModal(false)}>
              Sign In to Your Account
            </Link>
            <Link to="/signup" className="sb-btn sb-btn-secondary" onClick={() => setShowAuthModal(false)}>
              Create Free Account
            </Link>
          </div>
        </div>
      </Modal>

      <Footer />
    </div>
  )
}

export default GuestFeed
