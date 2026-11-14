import React, { useState, useEffect, useContext } from 'react'
import { Link, useHistory } from 'react-router-dom'
import { usercontext } from '../../App'
import Modal from '../common/Modal'
import Footer from '../common/Footer'

const CATEGORIES = ["All", "Prepared Meals", "Bakery & Breads", "Produce & Fruit", "Pantry & Groceries"]

const Feed = () => {
  const { state } = useContext(usercontext)
  const history = useHistory()

  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedPost, setSelectedPost] = useState(null)
  const [actionNotice, setActionNotice] = useState("")
  const [activeTab, setActiveTab] = useState("all") // "all", "my-activity", "impact"

  // Confirmation modals
  const [deleteTargetId, setDeleteTargetId] = useState(null)
  const [claimTargetPost, setClaimTargetPost] = useState(null)

  // Check auth
  useEffect(() => {
    const token = localStorage.getItem("jwt")
    if (!token) {
      history.push("/signin")
      return
    }

    fetch('/feed', {
      headers: {
        "Authorization": "Bearer " + token
      }
    })
      .then(res => {
        if (res.status === 401) {
          localStorage.clear()
          history.push("/signin")
          return null
        }
        return res.json()
      })
      .then(result => {
        setLoading(false)
        if (result && result.posts) {
          setPosts(result.posts)
        }
      })
      .catch(err => {
        setLoading(false)
        console.error("Error fetching feed:", err)
      })
  }, [history])

  // Confirm delete post
  const executeDelete = () => {
    if (!deleteTargetId) return

    fetch(`/deletepost/${deleteTargetId}`, {
      method: "DELETE",
      headers: {
        "Authorization": "Bearer " + localStorage.getItem("jwt")
      }
    })
      .then(res => res.json())
      .then(result => {
        setDeleteTargetId(null)
        if (result._id) {
          setPosts(prev => prev.filter(item => item._id !== result._id))
          setActionNotice("Listing deleted successfully.")
          setSelectedPost(null)
          setTimeout(() => setActionNotice(""), 3500)
        }
      })
      .catch(err => {
        setDeleteTargetId(null)
        console.error("Error deleting post:", err)
      })
  }

  // Confirm claim post
  const executeClaim = () => {
    if (!claimTargetPost) return

    fetch(`/claimpost/${claimTargetPost._id}`, {
      method: "PUT",
      headers: {
        "Authorization": "Bearer " + localStorage.getItem("jwt")
      }
    })
      .then(res => res.json())
      .then(result => {
        setClaimTargetPost(null)
        if (result.post) {
          setPosts(prev => prev.map(item => item._id === result.post._id ? { ...item, status: "claimed", claimedBy: state } : item))
          setActionNotice("You have claimed this food! Please coordinate pickup respectfully with the donor.")
          setSelectedPost(null)
          setTimeout(() => setActionNotice(""), 4500)
        } else if (result.error) {
          alert(result.error)
        }
      })
      .catch(err => {
        setClaimTargetPost(null)
        console.error("Error claiming post:", err)
      })
  }

  // Filter posts based on active tab & filters
  const myDonations = posts.filter(item => state && item.author && item.author._id === state._id)
  const myClaimedMeals = posts.filter(item => state && item.claimedBy && (item.claimedBy._id === state._id || item.claimedBy === state._id))

  const getDisplayedPosts = () => {
    let list = posts
    if (activeTab === "my-activity") {
      if (state && state.role === "donor") {
        list = myDonations
      } else if (state && state.role === "receiver") {
        list = myClaimedMeals
      } else if (state && state.role === "organization") {
        list = posts.filter(item => item.quantity && (item.quantity.toLowerCase().includes("crate") || item.quantity.toLowerCase().includes("bulk") || item.quantity.toLowerCase().includes("box")))
      }
    }

    return list.filter(item => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.address && item.address.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.author && item.author.name && item.author.name.toLowerCase().includes(searchQuery.toLowerCase()))

      const matchesCategory =
        selectedCategory === "All" ||
        (item.category && item.category.toLowerCase() === selectedCategory.toLowerCase())

      return matchesSearch && matchesCategory
    })
  }

  const displayedPosts = getDisplayedPosts()

  return (
    <div style={{ backgroundColor: "var(--sb-bg-alt)", minHeight: "calc(100vh - 76px)", display: "flex", flexDirection: "column" }}>
      {/* Role-Aware Dashboard Header */}
      <div style={{ backgroundColor: "#ffffff", borderBottom: "1px solid var(--sb-border)", padding: "36px 0" }}>
        <div className="sb-container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "20px" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                <span className="sb-badge sb-badge-green">
                  {state ? state.role : "Community"} Member Dashboard
                </span>
                <span style={{ color: "var(--sb-text-light)", fontSize: "0.85rem" }}>• Verified Account</span>
              </div>
              <h1 style={{ fontSize: "2.2rem", fontWeight: 800, color: "var(--sb-text-dark)", marginBottom: "6px" }}>
                Welcome back, {state ? state.name : "Friend"}!
              </h1>
              <p style={{ color: "var(--sb-text-muted)", fontSize: "1rem" }}>
                {state && state.role === "donor"
                  ? "Thank you for sharing your surplus food. Every listing directly prevents waste and feeds your community."
                  : state && state.role === "organization"
                  ? "Coordinating bulk rescue operations and community distribution."
                  : "Discover wholesome, prepared meals and fresh produce available for immediate pickup."}
              </p>
            </div>

            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <Link to="/createpost" className="sb-btn sb-btn-accent">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
                Post Surplus Food
              </Link>
              <Link to="/profile" className="sb-btn sb-btn-outline">
                Profile & Settings
              </Link>
            </div>
          </div>

          {/* Dashboard Navigation Tabs */}
          <div style={{ display: "flex", gap: "12px", marginTop: "28px", borderBottom: "1px solid var(--sb-border)", paddingBottom: "12px", flexWrap: "wrap" }}>
            <button
              className={`sb-filter-pill ${activeTab === "all" ? "active" : ""}`}
              onClick={() => setActiveTab("all")}
            >
              All Available Food ({posts.length})
            </button>
            <button
              className={`sb-filter-pill ${activeTab === "my-activity" ? "active" : ""}`}
              onClick={() => setActiveTab("my-activity")}
            >
              {state && state.role === "donor"
                ? `My Donations (${myDonations.length})`
                : state && state.role === "organization"
                ? "Bulk Rescue Hub"
                : `My Claimed Meals (${myClaimedMeals.length})`}
            </button>
            <button
              className={`sb-filter-pill ${activeTab === "impact" ? "active" : ""}`}
              onClick={() => setActiveTab("impact")}
            >
              Impact Overview
            </button>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="sb-container" style={{ padding: "40px 24px", flex: 1 }}>
        {actionNotice && (
          <div className="sb-alert sb-alert-success">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            <span>{actionNotice}</span>
          </div>
        )}

        {/* Tab 3: Impact Overview */}
        {activeTab === "impact" ? (
          <div>
            <div className="sb-stats-grid" style={{ marginBottom: "36px" }}>
              <div className="sb-stat-card">
                <div className="sb-stat-number">28,450+</div>
                <div className="sb-stat-label">Total Community Meals Shared</div>
              </div>
              <div className="sb-stat-card">
                <div className="sb-stat-number">22.5 Tons</div>
                <div className="sb-stat-label">Landfill Waste Diverted</div>
              </div>
              <div className="sb-stat-card">
                <div className="sb-stat-number">{myDonations.length}</div>
                <div className="sb-stat-label">Meals Contributed by You</div>
              </div>
              <div className="sb-stat-card">
                <div className="sb-stat-number">100%</div>
                <div className="sb-stat-label">Free Community Sharing</div>
              </div>
            </div>

            <div className="sb-card" style={{ padding: "32px", maxWidth: "800px", margin: "0 auto" }}>
              <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "12px", color: "var(--sb-text-dark)" }}>
                Community Guidelines & Safety Principles
              </h3>
              <p style={{ color: "var(--sb-text-muted)", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "16px" }}>
                ShareBite thrives on dignity, safety, and kindness. Donors ensure proper storage and temperature management, while receivers agree to pick up foods within designated expiry windows.
              </p>
              <div style={{ display: "flex", gap: "10px" }}>
                <Link to="/createpost" className="sb-btn sb-btn-primary">
                  Share New Food
                </Link>
                <button className="sb-btn sb-btn-outline" onClick={() => setActiveTab("all")}>
                  Return to Live Feed
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Filter & Search Bar */}
            <div className="sb-filter-bar">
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

              <div className="sb-input-wrapper sb-search-box">
                <span className="sb-input-icon">
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </span>
                <input
                  type="text"
                  className="sb-input sb-input-with-icon"
                  placeholder="Search listings, locations, donors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Listings Grid */}
            {loading ? (
              <div style={{ textAlign: "center", padding: "60px 0" }}>
                <span className="sb-spinner sb-spinner-emerald" style={{ width: "40px", height: "40px" }} />
                <p style={{ marginTop: "16px", color: "var(--sb-text-muted)" }}>Loading food listings...</p>
              </div>
            ) : displayedPosts.length === 0 ? (
              <div className="sb-card" style={{ padding: "60px 20px", textAlign: "center", maxWidth: "600px", margin: "40px auto" }}>
                <div style={{ fontSize: "3rem", marginBottom: "16px" }}>
                  <span role="img" aria-label="plant leaf">🌿</span>
                </div>
                <h3 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "8px" }}>
                  {activeTab === "my-activity" ? "No Activity Found Yet" : "No Listings Found"}
                </h3>
                <p style={{ color: "var(--sb-text-muted)", marginBottom: "20px" }}>
                  {activeTab === "my-activity"
                    ? (state && state.role === "donor"
                      ? "You haven't posted any surplus food yet. Share a meal today!"
                      : "You haven't claimed any food listings yet. Browse available food to reserve a meal.")
                    : "There are currently no active listings matching your filters."}
                </p>
                {activeTab === "my-activity" && state && state.role === "donor" ? (
                  <Link to="/createpost" className="sb-btn sb-btn-primary">
                    Post Surplus Food Now
                  </Link>
                ) : (
                  <button
                    className="sb-btn sb-btn-secondary"
                    onClick={() => {
                      setSearchQuery("")
                      setSelectedCategory("All")
                      setActiveTab("all")
                    }}
                  >
                    View All Active Food
                  </button>
                )}
              </div>
            ) : (
              <div className="sb-cards-grid">
                {displayedPosts.map(item => {
                  const isAuthor = state && item.author && item.author._id === state._id
                  const isClaimedByMe = state && item.claimedBy && (item.claimedBy._id === state._id || item.claimedBy === state._id)

                  return (
                    <div className="sb-food-card" key={item._id}>
                      <div className="sb-food-card-img-wrap">
                        <img src={item.photo} alt={item.title} className="sb-food-card-img" />
                        <div className="sb-food-card-status-badge">
                          <span className={`sb-badge ${item.status === "claimed" ? (isClaimedByMe ? "sb-badge-orange" : "sb-badge-gray") : "sb-badge-green"}`}>
                            {item.status === "claimed" ? (isClaimedByMe ? "Claimed by You" : "Claimed") : "Available"}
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
                            <span>{item.address || "Local Pickup"}</span>
                          </div>

                          <div className="sb-food-card-meta-item">
                            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Best before: {item.expiryHours || "Today"}</span>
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

                          <div style={{ display: "flex", gap: "6px" }}>
                            {isAuthor && (
                              <button
                                className="sb-btn sb-btn-danger sb-btn-sm"
                                title="Delete your post"
                                onClick={() => setDeleteTargetId(item._id)}
                              >
                                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            )}
                            <button
                              className="sb-btn sb-btn-secondary sb-btn-sm"
                              onClick={() => setSelectedPost(item)}
                            >
                              View Details
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* Food Details Modal */}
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
                {selectedPost.status === "claimed" ? "Claimed" : "Available"}
              </span>
              <span className="sb-badge sb-badge-blue">{selectedPost.category || "Prepared Meals"}</span>
              <span className="sb-badge sb-badge-orange">Allergens: {selectedPost.dietaryRestrict || "None"}</span>
            </div>

            <p style={{ fontSize: "1rem", color: "var(--sb-text-body)", marginBottom: "20px", lineHeight: 1.6 }}>
              {selectedPost.description}
            </p>

            <div style={{ background: "var(--sb-bg-alt)", padding: "16px", borderRadius: "var(--sb-radius-md)", marginBottom: "20px" }}>
              <div style={{ fontSize: "0.9rem", marginBottom: "8px", color: "var(--sb-text-dark)", fontWeight: 600 }}>
                <span role="img" aria-label="pin">📍</span> Pickup Address: <span style={{ fontWeight: 400, color: "var(--sb-text-muted)" }}>{selectedPost.address || "Local Pickup"}</span>
              </div>
              <div style={{ fontSize: "0.9rem", marginBottom: "8px", color: "var(--sb-text-dark)", fontWeight: 600 }}>
                <span role="img" aria-label="package">📦</span> Quantity / Servings: <span style={{ fontWeight: 400, color: "var(--sb-text-muted)" }}>{selectedPost.quantity || "Multiple Servings"}</span>
              </div>
              <div style={{ fontSize: "0.9rem", marginBottom: "8px", color: "var(--sb-text-dark)", fontWeight: 600 }}>
                <span role="img" aria-label="clock">⏰</span> Best Before: <span style={{ fontWeight: 400, color: "var(--sb-text-muted)" }}>{selectedPost.expiryHours || "Today"}</span>
              </div>
              {selectedPost.author && selectedPost.author.phone && (
                <div style={{ fontSize: "0.9rem", color: "var(--sb-text-dark)", fontWeight: 600 }}>
                  <span role="img" aria-label="phone">📞</span> Donor Contact: <a href={`tel:${selectedPost.author.phone}`} style={{ color: "var(--sb-primary)", fontWeight: 600 }}>{selectedPost.author.phone}</a>
                </div>
              )}
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <img
                  src={selectedPost.author && selectedPost.author.pic ? selectedPost.author.pic : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80"}
                  alt="Donor"
                  style={{ width: "42px", height: "42px", borderRadius: "50%", objectFit: "cover" }}
                />
                <div>
                  <div style={{ fontSize: "0.95rem", fontWeight: 700 }}>
                    {selectedPost.author ? selectedPost.author.name : "Verified Donor"}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--sb-text-muted)" }}>
                    {selectedPost.author && selectedPost.author.role ? selectedPost.author.role.toUpperCase() : "DONOR"}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                {state && selectedPost.author && selectedPost.author._id === state._id ? (
                  <button
                    className="sb-btn sb-btn-danger"
                    onClick={() => setDeleteTargetId(selectedPost._id)}
                  >
                    Delete Listing
                  </button>
                ) : selectedPost.status === "claimed" ? (
                  <button className="sb-btn sb-btn-outline" disabled>
                    Already Claimed
                  </button>
                ) : (
                  <button
                    className="sb-btn sb-btn-primary"
                    onClick={() => setClaimTargetPost(selectedPost)}
                  >
                    Claim Food for Pickup
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        title="Confirm Deletion"
        maxWidth="440px"
      >
        <p style={{ color: "var(--sb-text-body)", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "24px" }}>
          Are you sure you want to delete this food listing? This action cannot be undone.
        </p>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
          <button className="sb-btn sb-btn-outline" onClick={() => setDeleteTargetId(null)}>
            Cancel
          </button>
          <button className="sb-btn sb-btn-danger" onClick={executeDelete}>
            Confirm Delete
          </button>
        </div>
      </Modal>

      {/* Claim Confirmation Modal */}
      <Modal
        isOpen={!!claimTargetPost}
        onClose={() => setClaimTargetPost(null)}
        title="Confirm Food Claim"
        maxWidth="460px"
      >
        {claimTargetPost && (
          <div>
            <p style={{ color: "var(--sb-text-body)", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "16px" }}>
              You are claiming <strong>{claimTargetPost.title}</strong> from <strong>{claimTargetPost.author ? claimTargetPost.author.name : "Verified Donor"}</strong>.
            </p>
            <div style={{ background: "var(--sb-bg-alt)", padding: "14px", borderRadius: "var(--sb-radius-md)", fontSize: "0.85rem", marginBottom: "20px" }}>
              <div><span role="img" aria-label="pin">📍</span> Pickup: {claimTargetPost.address || "Local Pickup Area"}</div>
              <div><span role="img" aria-label="clock">⏰</span> Window: {claimTargetPost.expiryHours || "Today"}</div>
            </div>
            <p style={{ fontSize: "0.85rem", color: "var(--sb-text-muted)", marginBottom: "24px" }}>
              By confirming, you commit to arriving on time and handling food with dignity and care.
            </p>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
              <button className="sb-btn sb-btn-outline" onClick={() => setClaimTargetPost(null)}>
                Cancel
              </button>
              <button className="sb-btn sb-btn-primary" onClick={executeClaim}>
                Confirm & Reserve Meal
              </button>
            </div>
          </div>
        )}
      </Modal>

      <Footer />
    </div>
  )
}

export default Feed
