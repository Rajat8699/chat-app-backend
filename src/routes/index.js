const express = require("express")
const authRoutes = require("./authRoutes")
const contactsRoutes = require("./contactRoutes")
const contactRequestRoutes = require("./contactRequestRoutes")
const messageRoutes = require("./messageRoutes")

const router = express.Router()

router.use("/auth", authRoutes)
router.use("/contacts", contactsRoutes)
router.use("/requests", contactRequestRoutes)
router.use("/messages", messageRoutes)

module.exports = router
