const express = require("express")
const router = express.Router()
const mongoose = require("mongoose")
const User = mongoose.model("User")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const { JWT_SECRET } = require("../config/keys")
const requireLogin = require("../middlewares/requireLogin")

// Email format validation helper
const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// User Sign Up
router.post('/signup', async (req, res) => {
    try {
        const { name, email, password, phone, role, pic } = req.body

        if (!name || !email || !password) {
            return res.status(422).json({ error: "Please fill in all required fields (Name, Email, Password)." })
        }

        const normalizedEmail = email.trim().toLowerCase()
        if (!isValidEmail(normalizedEmail)) {
            return res.status(422).json({ error: "Please enter a valid email address." })
        }

        if (password.length < 6) {
            return res.status(422).json({ error: "Password must be at least 6 characters long." })
        }

        const existingUser = await User.findOne({ email: normalizedEmail })
        if (existingUser) {
            return res.status(422).json({ error: "An account with this email already exists. Please sign in instead." })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const user = new User({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            phone: phone ? phone.trim() : "",
            role: ["donor", "receiver", "organization"].includes(role) ? role : "donor",
            pic: pic || undefined
        })

        const savedUser = await user.save()
        const secret = JWT_SECRET || process.env.JWT_SECRET || "sharebitejwtsecretkey2026"
        const token = jwt.sign({ _id: savedUser._id }, secret)

        const { _id, role: userRole, pic: userPic, phone: userPhone } = savedUser

        return res.json({
            message: "Registration successful! Welcome to ShareBite.",
            token,
            user: { _id, name: savedUser.name, email: savedUser.email, phone: userPhone, role: userRole, pic: userPic }
        })
    } catch (err) {
        console.error("Signup error:", err)
        return res.status(500).json({ error: "Server error occurred during sign up. Please try again." })
    }
})

// User Sign In
router.post("/signin", async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(422).json({ error: "Please enter both email and password." })
        }

        const normalizedEmail = email.trim().toLowerCase()
        const savedUser = await User.findOne({ email: normalizedEmail })

        if (!savedUser) {
            return res.status(422).json({ error: "Invalid email or password. Please check your credentials or register." })
        }

        const doMatch = await bcrypt.compare(password, savedUser.password)
        if (!doMatch) {
            return res.status(422).json({ error: "Invalid email or password." })
        }

        const secret = JWT_SECRET || process.env.JWT_SECRET || "sharebitejwtsecretkey2026"
        const token = jwt.sign({ _id: savedUser._id }, secret)
        const { _id, name, pic, phone, role } = savedUser

        return res.json({
            message: "Sign in successful! Welcome back to ShareBite.",
            token,
            user: { _id, name, email: savedUser.email, pic, phone, role: role || "donor" }
        })
    } catch (err) {
        console.error("Signin error:", err)
        return res.status(500).json({ error: "Server error occurred during sign in. Please try again." })
    }
})

// Password Reset Request
router.post("/forgot-password", async (req, res) => {
    try {
        const { email } = req.body
        if (!email || !isValidEmail(email)) {
            return res.status(422).json({ error: "Please provide a valid registered email address." })
        }

        const user = await User.findOne({ email: email.trim().toLowerCase() })
        // Always return success message for security best practices (avoid user enumeration)
        return res.json({
            message: "If an account exists with this email, password reset instructions have been dispatched."
        })
    } catch (err) {
        console.error("Forgot password error:", err)
        return res.status(500).json({ error: "Could not process password reset request." })
    }
})

// Protected test endpoint
router.get("/protected", requireLogin, (req, res) => {
    res.json({ message: "Authenticated successfully", user: req.user })
})

module.exports = router
