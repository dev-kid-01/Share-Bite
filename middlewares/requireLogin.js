const jwt = require("jsonwebtoken")
const { JWT_SECRET } = require("../config/keys")
const mongoose = require("mongoose")

const User = mongoose.model("User")

module.exports = (req, res, next) => {
    const { authorization } = req.headers
    if (!authorization) {
        return res.status(401).json({ error: "You must be logged in to access this feature." })
    }

    const token = authorization.replace("Bearer ", "").trim()
    const secret = JWT_SECRET || process.env.JWT_SECRET || "sharebitejwtsecretkey2026"

    jwt.verify(token, secret, (err, payload) => {
        if (err) {
            return res.status(401).json({ error: "Your session has expired or is invalid. Please sign in again." })
        }

        const { _id } = payload
        User.findById(_id).select("-password").then(userdata => {
            if (!userdata) {
                return res.status(401).json({ error: "Account not found." })
            }
            req.user = userdata
            next()
        }).catch(error => {
            return res.status(500).json({ error: "Authentication lookup failed." })
        })
    })
}
