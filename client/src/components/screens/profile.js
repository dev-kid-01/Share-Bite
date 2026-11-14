import React, { useContext, useEffect, useState } from 'react'
import { Link, useHistory } from 'react-router-dom'
import { usercontext } from '../../App'
import Modal from '../common/Modal'
import Footer from '../common/Footer'

const Profile = () => {
  const { state, dispatch } = useContext(usercontext)
  const history = useHistory()

  const [myPosts, setMyPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showEditModal, setShowEditModal] = useState(false)
  const [newName, setNewName] = useState("")
  const [newPhone, setNewPhone] = useState("")
  const [newRole, setNewRole] = useState("donor")
  const [savingProfile, setSavingProfile] = useState(false)
  const [profileMsg, setProfileMsg] = useState("")

  // Avatar upload
  const [uploadingPic, setUploadingPic] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("jwt")
    if (!token) {
      history.push("/signin")
      return
    }

    if (state) {
      setNewName(state.name || "")
      setNewPhone(state.phone || "")
      setNewRole(state.role || "donor")
    }

    fetch("/profile", {
      headers: {
        "Authorization": "Bearer " + token
      }
    })
      .then(res => res.json())
      .then(result => {
        setLoading(false)
        if (result && result.mypost) {
          setMyPosts(result.mypost)
        }
      })
      .catch(err => {
        setLoading(false)
        console.error("Error loading profile:", err)
      })
  }, [history, state])

  // Delete post
  const handleDeletePost = (postId) => {
    if (!window.confirm("Are you sure you want to delete this listing?")) return

    fetch(`/deletepost/${postId}`, {
      method: "DELETE",
      headers: {
        "Authorization": "Bearer " + localStorage.getItem("jwt")
      }
    })
      .then(res => res.json())
      .then(result => {
        if (result._id) {
          setMyPosts(prev => prev.filter(item => item._id !== result._id))
        }
      })
      .catch(err => console.error("Error deleting post:", err))
  }

  // Update profile avatar
  const handleAvatarChange = (e) => {
    const file = e.target.files[0]
    if (!file) return

    setUploadingPic(true)
    const data = new FormData()
    data.append("file", file)
    data.append("upload_preset", "bongumusa")
    data.append("cloud_name", "dcjuakpsl")

    fetch("https://api.cloudinary.com/v1_1/dcjuakpsl/image/upload", {
      method: "POST",
      body: data
    })
      .then(res => res.json())
      .then(uploadRes => {
        const picUrl = uploadRes.url || URL.createObjectURL(file)
        return fetch("/updatepic", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("jwt")
          },
          body: JSON.stringify({ pic: picUrl })
        })
      })
      .then(res => res.json())
      .then(updatedUser => {
        setUploadingPic(false)
        if (updatedUser && updatedUser.pic) {
          const freshUser = { ...state, pic: updatedUser.pic }
          localStorage.setItem("user", JSON.stringify(freshUser))
          dispatch({ type: "UPDATEPIC", payload: { pic: updatedUser.pic } })
        }
      })
      .catch(() => {
        setUploadingPic(false)
      })
  }

  // Update profile details
  const handleSaveProfile = (e) => {
    e.preventDefault()
    setSavingProfile(true)
    setProfileMsg("")

    fetch("/updateprofile", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + localStorage.getItem("jwt")
      },
      body: JSON.stringify({
        name: newName,
        phone: newPhone,
        role: newRole
      })
    })
      .then(res => res.json())
      .then(result => {
        setSavingProfile(false)
        if (result._id) {
          const updatedUser = { ...state, name: result.name, phone: result.phone, role: result.role }
          localStorage.setItem("user", JSON.stringify(updatedUser))
          dispatch({ type: "USER", payload: updatedUser })
          setProfileMsg("Profile updated successfully!")
          setTimeout(() => {
            setShowEditModal(false)
            setProfileMsg("")
          }, 1000)
        }
      })
      .catch(() => {
        setSavingProfile(false)
      })
  }

  return (
    <div style={{ backgroundColor: "var(--sb-bg-alt)", minHeight: "calc(100vh - 76px)", display: "flex", flexDirection: "column" }}>
      {/* Profile Header Hero */}
      <div className="sb-profile-hero">
        <div className="sb-container">
          <div className="sb-profile-card">
            {/* Avatar with upload badge */}
            <div className="sb-profile-avatar-wrap">
              <img
                src={state && state.pic ? state.pic : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80"}
                alt="Profile Avatar"
                className="sb-profile-avatar"
              />
              <label
                style={{
                  position: "absolute",
                  bottom: "4px",
                  right: "4px",
                  background: "var(--sb-primary)",
                  color: "#ffffff",
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  boxShadow: "var(--sb-shadow-md)"
                }}
                title="Change avatar picture"
              >
                {uploadingPic ? (
                  <span className="sb-spinner" style={{ width: "14px", height: "14px" }} />
                ) : (
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                )}
                <input type="file" accept="image/*" onChange={handleAvatarChange} style={{ display: "none" }} />
              </label>
            </div>

            {/* Profile Info */}
            <div className="sb-profile-details">
              <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", marginBottom: "4px" }}>
                <h1 className="sb-profile-name">{state ? state.name : "ShareBite Member"}</h1>
                <span className="sb-badge sb-badge-green">
                  {state ? state.role : "donor"}
                </span>
              </div>

              <div className="sb-profile-meta">
                <span><span role="img" aria-label="email">📧</span> {state ? state.email : "email@example.com"}</span>
                {state && state.phone && <span><span role="img" aria-label="phone">📞</span> {state.phone}</span>}
                <span><span role="img" aria-label="package">📦</span> {myPosts.length} Active Donation Listing(s)</span>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button className="sb-btn sb-btn-outline sb-btn-sm" onClick={() => setShowEditModal(true)}>
                Edit Profile
              </button>
              <Link to="/createpost" className="sb-btn sb-btn-accent sb-btn-sm">
                + New Listing
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Postings Gallery */}
      <div className="sb-container" style={{ padding: "40px 24px", flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 700, color: "var(--sb-text-dark)" }}>
            My Active Food Listings
          </h2>
          <span style={{ fontSize: "0.9rem", color: "var(--sb-text-muted)" }}>
            Showing {myPosts.length} item(s)
          </span>
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <span className="sb-spinner sb-spinner-emerald" style={{ width: "36px", height: "36px" }} />
            <p style={{ marginTop: "12px", color: "var(--sb-text-muted)" }}>Loading your postings...</p>
          </div>
        ) : myPosts.length === 0 ? (
          <div className="sb-card" style={{ padding: "60px 20px", textAlign: "center", maxWidth: "560px", margin: "30px auto" }}>
            <div style={{ fontSize: "3rem", marginBottom: "14px" }}><span role="img" aria-label="salad bowl">🥗</span></div>
            <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "8px" }}>
              You haven't posted any food donations yet
            </h3>
            <p style={{ color: "var(--sb-text-muted)", marginBottom: "24px", fontSize: "0.95rem" }}>
              Have surplus bread, prepared meals, or fresh produce? Post your first donation and help feed someone in need today!
            </p>
            <Link to="/createpost" className="sb-btn sb-btn-primary">
              Post Surplus Food Now
            </Link>
          </div>
        ) : (
          <div className="sb-cards-grid">
            {myPosts.map(item => (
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
                      <span>{item.address || "Local Pickup"}</span>
                    </div>
                    <div className="sb-food-card-meta-item">
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Best before: {item.expiryHours || "Today"}</span>
                    </div>
                  </div>

                  <div className="sb-food-card-footer">
                    <span style={{ fontSize: "0.85rem", color: "var(--sb-text-muted)" }}>
                      {item.quantity || "Multiple Servings"}
                    </span>
                    <button
                      className="sb-btn sb-btn-danger sb-btn-sm"
                      onClick={() => handleDeletePost(item._id)}
                    >
                      Delete Post
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Profile Modal */}
      <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Profile Details">
        <form onSubmit={handleSaveProfile}>
          {profileMsg && (
            <div className="sb-alert sb-alert-success">
              <span>{profileMsg}</span>
            </div>
          )}

          <div className="sb-form-group">
            <label className="sb-form-label">Name / Organization Name</label>
            <input
              type="text"
              className="sb-input"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              required
            />
          </div>

          <div className="sb-form-group">
            <label className="sb-form-label">Phone Number</label>
            <input
              type="tel"
              className="sb-input"
              placeholder="+1 (555) 000-0000"
              value={newPhone}
              onChange={(e) => setNewPhone(e.target.value)}
            />
          </div>

          <div className="sb-form-group">
            <label className="sb-form-label">Role Type</label>
            <select
              className="sb-input sb-select"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
            >
              <option value="donor">Food Donor</option>
              <option value="receiver">Food Receiver</option>
              <option value="organization">Organization / NGO</option>
            </select>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "20px" }}>
            <button type="button" className="sb-btn sb-btn-outline" onClick={() => setShowEditModal(false)}>
              Cancel
            </button>
            <button type="submit" className="sb-btn sb-btn-primary" disabled={savingProfile}>
              {savingProfile ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </Modal>

      <Footer />
    </div>
  )
}

export default Profile
