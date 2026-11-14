# ShareBite

> **Share Food. Spread Kindness. Reduce Waste.**

ShareBite is a modern, responsive, full-stack food-sharing platform connecting local restaurants, bakeries, caterers, and individuals with neighbors, charities, and community shelters to rescue surplus food and eliminate hunger.

---

## Brand Identity & Vision

- **Name:** ShareBite
- **Tagline:** Share Food. Spread Kindness. Reduce Waste.
- **Design Language:** Modern SaaS interface featuring deep emerald green (`#065f46`), fresh mint green (`#10b981`), and warm orange (`#f97316`).
- **Typography:** Inter & Poppins.

---

## Key Features

- **Public Landing Page:** Engaging hero section, impact statistics, 3-step process, featured food listings, and interactive community modals.
- **Role-Based Authentication:**
  - 🥦 **Food Donors:** Restaurants, bakeries, caterers, and individuals listing fresh surplus meals.
  - 🍽️ **Food Receivers:** Families, students, and community members reserving free meals.
  - 🏢 **Organizations & NGOs:** Shelters and food banks coordinating bulk distributions.
- **Guest Food Directory:** Publicly discoverable food directory with multi-tag filtering (category, dietary requirements, and locations). Guests are invited to sign in or register before claiming meals.
- **Community Dashboard & Live Feed:** Real-time post listing, food reservation system, and author management.
- **Food Donation Manager:** Create listings with photo uploads, dietary tags, pickup address, expiry time, and serving quantities.
- **User Profile Management:** Avatar management, listing history, and profile updates.
- **Security & REST API:** Industry-standard bcrypt password hashing and JSON Web Tokens (JWT).

---

## Quick Start

### 1. Requirements
- Node.js (v18+)
- MongoDB (running locally or MongoDB Atlas connection)

### 2. Configuration
Verify `.env` in the root folder:
```env
PORT=4949
MONGOURI=mongodb://127.0.0.1:27017/sharebite
JWT_SECRET=sharebitejwtsecretkey2026
```

### 3. Run the Application
```bash
# Build the client
npm run build

# Start the server
npm start
```

Visit the application at: **`http://localhost:4949`**
