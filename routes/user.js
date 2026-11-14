const express = require("express")
const router = express.Router()
const mongoose = require('mongoose')
const requireLogin = require('../middlewares/requireLogin')
const Post = mongoose.model("Post")
const User = mongoose.model("User")

// Update profile picture
router.put('/updatepic', requireLogin, async (req, res) => {
    try {
        const { pic } = req.body
        if (!pic) {
            return res.status(422).json({ error: "No picture URL provided." })
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.user._id,
            { $set: { pic } },
            { new: true }
        ).select("-password")

        res.json(updatedUser)
    } catch (err) {
        console.error("Error updating profile picture:", err)
        return res.status(422).json({ error: "Cannot update profile picture." })
    }
})

// Update user profile details (phone, name, role)
router.put('/updateprofile', requireLogin, async (req, res) => {
    try {
        const { name, phone, role } = req.body
        const updateFields = {}
        if (name) updateFields.name = name.trim()
        if (phone !== undefined) updateFields.phone = phone.trim()
        if (role && ["donor", "receiver", "organization"].includes(role)) {
            updateFields.role = role
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.user._id,
            { $set: updateFields },
            { new: true }
        ).select("-password")

        res.json(updatedUser)
    } catch (err) {
        console.error("Error updating profile details:", err)
        return res.status(422).json({ error: "Cannot update profile details." })
    }
})

module.exports = router
