import React, { useState, useEffect, useContext } from 'react'
import { Link, useHistory } from 'react-router-dom'
import { usercontext } from '../../App'
import Footer from '../common/Footer'
import Modal from '../common/Modal'

// Curated fallback data for featured listings in case the database is freshly initialized
const DEFAULT_FEATURED = [
  {
    _id: "sample-1",
    title: "Artisan Sourdough Loaves & Croissants",
    description: "Freshly baked artisan loaves and buttery croissants from our morning bake. Packaged securely, ideal for families or community centers.",
    photo: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    address: "142 Market Street, Downtown",
    quantity: "18 Loaves & 24 Croissants",
    expiryHours: "Today by 8:00 PM",
    category: "Bakery & Breads",
    dietaryRestrict: "Vegetarian",
    status: "available",
    author: {
      name: "Green Leaf Bakery",
      pic: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=300&q=80",
      role: "donor"
    }
  },
  {
    _id: "sample-2",
    title: "Mediterranean Grain & Roasted Veggie Bowls",
    description: "Nutritious individually sealed grain bowls featuring organic quinoa, roasted sweet potatoes, spiced chickpeas, and fresh tahini dressing.",
    photo: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
    address: "75 Elm Boulevard, West End",
    quantity: "15 Individual Bowls",
    expiryHours: "Within 3 hours",
    category: "Prepared Meals",
    dietaryRestrict: "Vegan, Halal, Gluten-Free",
    status: "available",
    author: {
      name: "Harvest Bistro",
      pic: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=300&q=80",
      role: "donor"
    }
  },
  {
    _id: "sample-3",
    title: "Honeycrisp Apples & Sweet Citrus Crates",
    description: "Freshly harvested crisp apples and juicy Valencia oranges from today's local farmers market surplus.",
    photo: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=800&q=80",
    address: "210 Community Center Way",
    quantity: "3 Wooden Crates",
    expiryHours: "Next 48 hours",
    category: "Produce & Fruit",
    dietaryRestrict: "Organic, Vegan",
    status: "available",
    author: {
      name: "Community Harvest Hub",
      pic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
      role: "organization"
    }
  }
]

const Landing = () => {
  const { state } = useContext(usercontext)
  const history = useHistory()
  const [featuredPosts, setFeaturedPosts] = useState([])
  const [selectedPost, setSelectedPost] = useState(null)
  const [showAuthPrompt, setShowAuthPrompt] = useState(false)

  useEffect(() => {
    fetch('/guestfeed')
      .then(res => res.json())
      .then(data => {
        if (data.posts && data.posts.length > 0) {
          setFeaturedPosts(data.posts.slice(0, 3))
        } else {
          setFeaturedPosts(DEFAULT_FEATURED)
        }
      })
      .catch(() => {
        setFeaturedPosts(DEFAULT_FEATURED)
      })
  }, [])

  const handleClaimClick = (post) => {
    if (state) {
      history.push('/feed')
    } else {
      setSelectedPost(null)
      setShowAuthPrompt(true)
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* 1. Hero Section */}
      <section className="sb-hero-section" id="home">
        <div className="sb-container">
          <div className="sb-hero-grid">
            <div>
              <div className="sb-hero-pill">
                <span role="img" aria-label="sprout" style={{ fontSize: "1rem" }}>🌱</span>
                <span>The Community Food Sharing Movement</span>
              </div>
              <h1 className="sb-hero-title">
                Good Food Deserves a <span className="sb-hero-highlight">Second Chance.</span>
              </h1>
              <p className="sb-hero-subtitle">
                ShareBite bridges the gap between surplus food and empty plates. We connect restaurants, caterers, bakeries, and caring individuals with local community members and shelters to ensure no great meal goes to waste.
              </p>

              <div className="sb-hero-actions">
                <Link to={state ? "/feed" : "/guestfeed"} className="sb-btn sb-btn-primary sb-btn-lg">
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Explore Available Food
                </Link>
                <Link to={state ? "/createpost" : "/signup"} className="sb-btn sb-btn-secondary sb-btn-lg">
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                  Start Sharing Food
                </Link>
              </div>

              <div className="sb-hero-badges">
                <div className="sb-hero-badge-item">
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>100% Free Sharing</span>
                </div>
                <div className="sb-hero-badge-item">
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Verified Donors</span>
                </div>
                <div className="sb-hero-badge-item">
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Zero Food Waste</span>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="sb-hero-visual">
              <div className="sb-hero-image-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80"
                  alt="Community Food Sharing volunteers"
                  className="sb-hero-image"
                />
              </div>

              {/* Floating Impact Card 1 */}
              <div className="sb-hero-float-card sb-hero-float-card-1">
                <div style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  background: "#d1fae5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#065f46"
                }}>
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--sb-text-dark)" }}>
                    18.5 Tons
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "var(--sb-text-muted)" }}>
                    Food Waste Prevented
                  </div>
                </div>
              </div>

              {/* Floating Impact Card 2 */}
              <div className="sb-hero-float-card sb-hero-float-card-2">
                <div style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  background: "#ffedd5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#ea580c"
                }}>
                  <span role="img" aria-label="meal bowl" style={{ fontSize: "1.2rem" }}>🍲</span>
                </div>
                <div>
                  <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--sb-text-dark)" }}>
                    28,450+
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "var(--sb-text-muted)" }}>
                    Fresh Meals Shared
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Impact Statistics */}
      <section className="sb-stats-section" id="impact">
        <div className="sb-container">
          <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <span className="sb-badge sb-badge-blue" style={{ fontSize: "0.75rem" }}>
              Sample Benchmark Metrics • Pilot Cohort
            </span>
          </div>
          <div className="sb-stats-grid">
            <div className="sb-stat-card">
              <div className="sb-stat-icon-wrapper">
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V4a2 2 0 10-2 2h2zm0 13a7 7 0 100-14 7 7 0 000 14z" />
                </svg>
              </div>
              <div className="sb-stat-number">28,450+</div>
              <div className="sb-stat-label">Meals Shared</div>
            </div>

            <div className="sb-stat-card">
              <div className="sb-stat-icon-wrapper" style={{ background: "#ffedd5", color: "#ea580c" }}>
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="sb-stat-number">1,420+</div>
              <div className="sb-stat-label">Active Donors</div>
            </div>

            <div className="sb-stat-card">
              <div className="sb-stat-icon-wrapper" style={{ background: "#dcfce7", color: "#059669" }}>
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                </svg>
              </div>
              <div className="sb-stat-number">22.5 Tons</div>
              <div className="sb-stat-label">Food Saved</div>
            </div>

            <div className="sb-stat-card">
              <div className="sb-stat-icon-wrapper" style={{ background: "#f3e8ff", color: "#7c3aed" }}>
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div className="sb-stat-number">65+</div>
              <div className="sb-stat-label">Communities Supported</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How It Works */}
      <section className="sb-steps-section" id="how-it-works">
        <div className="sb-container">
          <div className="sb-section-header">
            <span className="sb-section-pill">Simple 3-Step Process</span>
            <h2 className="sb-section-title">How ShareBite Works</h2>
            <p className="sb-section-subtitle">
              Sharing food should be effortless, dignified, and fast. In just minutes, you can rescue wholesome food or access meals in your neighborhood.
            </p>
          </div>

          <div className="sb-steps-grid">
            <div className="sb-step-card">
              <div className="sb-step-number">01</div>
              <div className="sb-step-icon">
                <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              </div>
              <h3 className="sb-step-title">1. Register on ShareBite</h3>
              <p className="sb-step-desc">
                Create your verified profile in under a minute. Choose your role: Food Donor, Food Receiver, or Community Non-Profit / Shelter.
              </p>
            </div>

            <div className="sb-step-card">
              <div className="sb-step-number">02</div>
              <div className="sb-step-icon" style={{ background: "#ffedd5", color: "#ea580c" }}>
                <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="sb-step-title">2. Donate or Discover</h3>
              <p className="sb-step-desc">
                Donors snap a photo, add dietary tags, and post surplus food. Receivers browse real-time listings filtered by proximity and dietary preferences.
              </p>
            </div>

            <div className="sb-step-card">
              <div className="sb-step-number">03</div>
              <div className="sb-step-icon" style={{ background: "#d1fae5", color: "#065f46" }}>
                <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                </svg>
              </div>
              <h3 className="sb-step-title">3. Connect & Make an Impact</h3>
              <p className="sb-step-desc">
                Coordinate a respectful, safe pickup handoff. Every successfully shared meal strengthens community ties and reduces environmental footprint.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Food Listings */}
      <section className="sb-listings-section" id="featured-food">
        <div className="sb-container">
          <div className="sb-section-header">
            <span className="sb-section-pill">Fresh From Donors</span>
            <h2 className="sb-section-title">Available Food Right Now</h2>
            <p className="sb-section-subtitle">
              Take a look at recent wholesome food items donated by local bakeries, caterers, and neighbors in your area.
            </p>
          </div>

          <div className="sb-cards-grid">
            {featuredPosts.map(post => (
              <div className="sb-food-card" key={post._id}>
                <div className="sb-food-card-img-wrap">
                  <img
                    src={post.photo}
                    alt={post.title}
                    className="sb-food-card-img"
                  />
                  <div className="sb-food-card-status-badge">
                    <span className={`sb-badge ${post.status === "claimed" ? "sb-badge-gray" : "sb-badge-green"}`}>
                      {post.status === "claimed" ? "Claimed" : "Available Now"}
                    </span>
                  </div>
                  <div className="sb-food-card-category-badge">
                    <span className="sb-badge sb-badge-blue">
                      {post.category || "Prepared Meals"}
                    </span>
                  </div>
                </div>

                <div className="sb-food-card-body">
                  <h3 className="sb-food-card-title">{post.title}</h3>
                  <p className="sb-food-card-desc">{post.description}</p>

                  <div className="sb-food-card-meta">
                    <div className="sb-food-card-meta-item">
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{post.address || "Local Pickup"}</span>
                    </div>

                    <div className="sb-food-card-meta-item">
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Best before: {post.expiryHours || "Today"}</span>
                    </div>

                    <div className="sb-food-card-meta-item">
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Dietary: {post.dietaryRestrict || "None"}</span>
                    </div>
                  </div>

                  <div className="sb-food-card-footer">
                    <div className="sb-donor-mini">
                      <img
                        src={post.author && post.author.pic ? post.author.pic : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80"}
                        alt={post.author ? post.author.name : "Donor"}
                        className="sb-donor-mini-pic"
                      />
                      <span className="sb-donor-mini-name">
                        {post.author ? post.author.name : "Verified Donor"}
                      </span>
                    </div>

                    <button
                      className="sb-btn sb-btn-secondary sb-btn-sm"
                      onClick={() => setSelectedPost(post)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link to={state ? "/feed" : "/guestfeed"} className="sb-btn sb-btn-primary sb-btn-lg">
              Browse All Listings
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Why Choose ShareBite */}
      <section className="sb-why-section" id="about">
        <div className="sb-container">
          <div className="sb-section-header">
            <span className="sb-section-pill">Our Core Purpose</span>
            <h2 className="sb-section-title">Why Choose ShareBite?</h2>
            <p className="sb-section-subtitle">
              We envision a world where surplus food nourishes people rather than landfills. Here is how ShareBite makes a tangible difference every single day.
            </p>
          </div>

          <div className="sb-why-grid">
            <div className="sb-why-card">
              <div className="sb-why-icon">
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="sb-why-title">Reduce Food Waste</h3>
              <p className="sb-why-desc">
                Over a trillion dollars of edible food is discarded annually. ShareBite redirects wholesome meals, directly cutting greenhouse gas emissions.
              </p>
            </div>

            <div className="sb-why-card">
              <div className="sb-why-icon" style={{ color: "#ea580c" }}>
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="sb-why-title">Support Local Communities</h3>
              <p className="sb-why-desc">
                From working parents and university students to non-profit pantries, we ensure support reaches neighbors with zero stigma and pure dignity.
              </p>
            </div>

            <div className="sb-why-card">
              <div className="sb-why-icon" style={{ color: "#0284c7" }}>
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="sb-why-title">Make Food Accessible</h3>
              <p className="sb-why-desc">
                Instant posting, clear allergen notices, and direct pickup coordination ensure nutritious food is accessible right when and where it is needed.
              </p>
            </div>

            <div className="sb-why-card">
              <div className="sb-why-icon" style={{ color: "#059669" }}>
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="sb-why-title">Promote Sustainable Living</h3>
              <p className="sb-why-desc">
                We empower everyday businesses and households to be active stewards of the environment through circular sharing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Call to Action Banner */}
      <section className="sb-cta-section">
        <div className="sb-container">
          <div className="sb-cta-content">
            <span className="sb-badge sb-badge-orange" style={{ marginBottom: "16px" }}>
              Join The Movement
            </span>
            <h2 className="sb-cta-title">One Small Share Can Make a Big Difference.</h2>
            <p className="sb-cta-subtitle">
              Whether you are a bakery with evening pastries, a restaurant with prepared catering trays, or someone who loves their community—your extra plate can change someone's day.
            </p>
            <div className="sb-cta-actions">
              <Link to="/signup" className="sb-btn sb-btn-accent sb-btn-lg">
                Create Free Account
              </Link>
              <Link to="/guestfeed" className="sb-btn sb-btn-outline sb-btn-lg" style={{ color: "#ffffff", borderColor: "rgba(255,255,255,0.4)" }}>
                Explore Active Posts
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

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

            <div style={{ background: "var(--sb-bg-alt)", padding: "16px", borderRadius: "var(--sb-radius-md)", marginBottom: "24px" }}>
              <div style={{ fontSize: "0.9rem", marginBottom: "8px", color: "var(--sb-text-dark)", fontWeight: 600 }}>
                <span role="img" aria-label="pin">📍</span> Pickup Location: <span style={{ fontWeight: 400, color: "var(--sb-text-muted)" }}>{selectedPost.address || "Local Pickup"}</span>
              </div>
              <div style={{ fontSize: "0.9rem", marginBottom: "8px", color: "var(--sb-text-dark)", fontWeight: 600 }}>
                <span role="img" aria-label="package">📦</span> Quantity / Volume: <span style={{ fontWeight: 400, color: "var(--sb-text-muted)" }}>{selectedPost.quantity || "Multiple Servings"}</span>
              </div>
              <div style={{ fontSize: "0.9rem", color: "var(--sb-text-dark)", fontWeight: 600 }}>
                <span role="img" aria-label="clock">⏰</span> Best Before: <span style={{ fontWeight: 400, color: "var(--sb-text-muted)" }}>{selectedPost.expiryHours || "Today"}</span>
              </div>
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
                    Verified ShareBite Donor
                  </div>
                </div>
              </div>

              <button
                className="sb-btn sb-btn-primary"
                onClick={() => handleClaimClick(selectedPost)}
              >
                Claim This Food
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Guest Auth Prompt Modal */}
      <Modal
        isOpen={showAuthPrompt}
        onClose={() => setShowAuthPrompt(false)}
        title="Sign In to Claim Food"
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
          <p style={{ color: "var(--sb-text-body)", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "24px" }}>
            Joining ShareBite is free and takes under 30 seconds. A verified account helps our community ensure safety, dignity, and accurate handoff coordination.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <Link to="/signin" className="sb-btn sb-btn-primary" onClick={() => setShowAuthPrompt(false)}>
              Sign In to Existing Account
            </Link>
            <Link to="/signup" className="sb-btn sb-btn-secondary" onClick={() => setShowAuthPrompt(false)}>
              Create Free Account
            </Link>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default Landing
