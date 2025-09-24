const express = require("express")
const router = express.Router()
const { signup, login, me, refresh, logout } = require("../controllers/authController")

router.post("/signup", signup)
router.post("/login", login)
router.get("/me", me);
router.post("/refresh", refresh)
router.post("/logout", logout)

module.exports = router
