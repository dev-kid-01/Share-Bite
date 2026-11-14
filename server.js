const express = require("express")
const app = express()
const mongoose = require("mongoose")
require('dotenv').config()
const { MONGOURI } = require("./config/keys")
const cors = require('cors')
const path = require("path")

const PORT = process.env.PORT || 4949

// Enable CORS and JSON parsing
app.use(cors())
app.use(express.json())

// Register MongoDB Models
require("./models/user")
require("./models/post")

// Connect MongoDB
const dbUri = MONGOURI || process.env.MONGOURI || "mongodb://127.0.0.1:27017/sharebite"
mongoose.connect(dbUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useFindAndModify: false
}).then(() => {
    console.log("MongoDB Connected successfully for ShareBite")
}).catch((err) => {
    console.error("MongoDB Connection error:", err)
})

// Connect API Routes
app.use(require("./routes/auth"))
app.use(require("./routes/post"))
app.use(require("./routes/user"))

// Serve static React build in production
app.use(express.static(path.resolve(__dirname, 'client', 'build')))

// Catch-all route to serve React Single Page Application
app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'))
})

app.listen(PORT, () => {
    console.log(`ShareBite server is running on port ${PORT}`)
})
