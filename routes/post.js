const express = require("express")
const router = express.Router()
const mongoose = require("mongoose")

const Post = mongoose.model("Post")
const requireLogin = require("../middlewares/requireLogin")

// Guest Feed: Publicly accessible feed of food donations
router.get("/guestfeed", async (req, res) => {
    try {
        const posts = await Post.find()
            .populate("author", "_id name pic role")
            .sort({ createdAt: -1 })

        res.json({ posts })
    } catch (err) {
        console.error("Error fetching guest feed:", err)
        res.status(500).json({ error: "Failed to fetch food listings." })
    }
})

// Authenticated Feed: For logged-in donors and receivers
router.get("/feed", requireLogin, async (req, res) => {
    try {
        const posts = await Post.find()
            .populate("author", "_id name pic role phone")
            .populate("claimedBy", "_id name")
            .sort({ createdAt: -1 })

        res.json({ posts })
    } catch (err) {
        console.error("Error fetching feed:", err)
        res.status(500).json({ error: "Failed to fetch community feed." })
    }
})

// Single Post Details
router.get("/post/:id", async (req, res) => {
    try {
        const post = await Post.findById(req.params.id)
            .populate("author", "_id name pic role phone")
            .populate("claimedBy", "_id name")

        if (!post) {
            return res.status(404).json({ error: "Food listing not found." })
        }
        res.json({ post })
    } catch (err) {
        res.status(404).json({ error: "Food listing not found." })
    }
})

// Create Post / Share Food
router.post("/createpost", requireLogin, async (req, res) => {
    try {
        const {
            title,
            description,
            photo,
            address,
            dietaryRestrict,
            quantity,
            expiryHours,
            category
        } = req.body

        if (!title || !description || !photo) {
            return res.status(422).json({ error: "Please provide a title, description, and food photo." })
        }

        const post = new Post({
            title: title.trim(),
            description: description.trim(),
            photo,
            address: address ? address.trim() : "Local Pickup Available",
            dietaryRestrict: dietaryRestrict || "None",
            quantity: quantity || "Multiple Servings",
            expiryHours: expiryHours || "Within 4 hours",
            category: category || "Prepared Meals",
            status: "available",
            author: req.user._id
        })

        const savedPost = await post.save()
        await savedPost.populate("author", "_id name pic role phone").execPopulate ? await savedPost.populate("author", "_id name pic role phone").execPopulate() : await savedPost.populate("author", "_id name pic role phone")

        res.json({ message: "Food shared successfully! Thank you for reducing waste.", post: savedPost })
    } catch (err) {
        console.error("Error creating post:", err)
        res.status(500).json({ error: "Failed to create food post. Please try again." })
    }
})

// Claim a Food Listing
router.put("/claimpost/:postid", requireLogin, async (req, res) => {
    try {
        const post = await Post.findById(req.params.postid)
        if (!post) {
            return res.status(404).json({ error: "Post not found." })
        }

        if (post.status === "claimed") {
            return res.status(400).json({ error: "This meal has already been claimed by someone in the community." })
        }

        post.status = "claimed"
        post.claimedBy = req.user._id
        const updatedPost = await post.save()

        res.json({ message: "You have successfully claimed this food! Please coordinate pickup respectfully.", post: updatedPost })
    } catch (err) {
        console.error("Error claiming post:", err)
        res.status(500).json({ error: "Failed to claim listing." })
    }
})

// User's own postings
router.get("/profile", requireLogin, async (req, res) => {
    try {
        const mypost = await Post.find({ author: req.user._id })
            .populate("author", "_id name pic role phone")
            .sort({ createdAt: -1 })

        res.json({ mypost })
    } catch (err) {
        console.error("Error fetching user profile posts:", err)
        res.status(500).json({ error: "Failed to fetch user listings." })
    }
})

// Delete a Post
router.delete("/deletepost/:postid", requireLogin, async (req, res) => {
    try {
        const post = await Post.findById(req.params.postid).populate("author", "_id")
        if (!post) {
            return res.status(404).json({ error: "Post not found." })
        }

        if (post.author._id.toString() !== req.user._id.toString()) {
            return res.status(403).json({ error: "Unauthorized to delete this post." })
        }

        await post.remove()
        res.json({ _id: post._id, message: "Listing deleted successfully." })
    } catch (err) {
        console.error("Error deleting post:", err)
        res.status(500).json({ error: "Failed to delete listing." })
    }
})

module.exports = router
