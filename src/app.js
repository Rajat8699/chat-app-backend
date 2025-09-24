const express = require("express")
const cors = require("cors")
const routes = require("./routes")
const { errorHandler } = require("./middlewares")
const cookieParser = require("cookie-parser")
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use("/uploads", express.static("uploads"))
app.use(cookieParser())

app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
)

app.use("/api", routes)

// fallback
app.use((req, res) => res.status(404).json({ error: "Not found" }))

// centralized handler (should be last)
app.use(errorHandler)

module.exports = app
