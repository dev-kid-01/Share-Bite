const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    photo: {
        type: String,
        required: true
    },
    address: {
        type: String,
        default: ""
    },
    quantity: {
        type: String,
        default: "Multiple Servings"
    },
    expiryHours: {
        type: String,
        default: "Within 4 hours"
    },
    category: {
        type: String,
        default: "Prepared Meals"
    },
    dietaryRestrict: {
        type: String,
        default: "None"
    },
    status: {
        type: String,
        enum: ["available", "claimed", "reserved"],
        default: "available"
    },
    claimedBy: {
        type: ObjectId,
        ref: "User",
        default: null
    },
    lat: {
        type: Number,
        default: 0
    },
    lng: {
        type: Number,
        default: 0
    },
    author: {
        type: ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

const Post = mongoose.model("Post", postSchema);

module.exports = Post;
