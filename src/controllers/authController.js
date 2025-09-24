  const { User } = require("../models")
  const { authService } = require("../services")
  const { verifyRefreshToken, signAccessToken, signRefreshToken } = require("../utils/jwt")

  function setRefreshCookie(res, refreshToken) {
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    })
  }

  async function signup(req, res, next) {
    try {
      const { name, username, email, phone, password, profilePicture } = req.body
      const { user, accessToken, refreshToken} = await authService.signup({ name, username, email, phone, password, profilePicture })

      setRefreshCookie(res, refreshToken)

      res.status(201).json({
        user: { id: user._id, username: user.username, email: user.email, name: user.name },
        accessToken,
      })
    } catch (err) {
      next(err)
    }
  }

  async function login(req, res, next) {
    try {
      const { emailOrUsername, password } = req.body
      const {user, accessToken, refreshToken} = await authService.login({ emailOrUsername, password })

      setRefreshCookie(res, refreshToken)

      res.json({
        user: {_id:user._id, username: user.username, email: user.email, name: user.name, profilePicture: user.profilePicture },
        accessToken,
      })
    } catch (err) {
      next(err)
    }
  }

  async function me(req, res, next) {
    try {
      const authHeader = req.headers.authorization
      if (!authHeader) return res.status(401).json({ error: "No token provided" })

      const token = authHeader.split(" ")[1]
      const user = await authService.getCurrentUser(token)
      res.json(user)
    } catch (err) {
      return res.status(401).json({ error: err.message })
    }
  }

  async function logout(req, res) {
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    })
    res.json({ message: "Logged out successfully" })
  }

  async function refresh(req, res) {
    try {
      // Prefer cookies over body for security
      const refreshToken =
        req.cookies?.refreshToken || req.body?.refreshToken

      if (!refreshToken) {
        return res.status(401).json({ error: "No refresh token provided" })
      }

      // Verify refresh token
      const payload = verifyRefreshToken(refreshToken)
      const user = await User.findById(payload.id).select("-password")
      if (!user) {
        return res.status(404).json({ error: "User not found" })
      }

      // Generate new tokens
      const newAccessToken = signAccessToken({ id: user._id })
      const newRefreshToken = signRefreshToken({ id: user._id })

      // --- Option 1: Cookie-based (recommended) ---
      res.cookie("refreshToken", newRefreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      })

      // --- Option 2: JSON body (if not using cookies) ---
      // res.json({ accessToken: newAccessToken, refreshToken: newRefreshToken })

      // If using cookies, just return access token
      return res.json({ accessToken: newAccessToken })
    } catch (err) {
      console.error("Refresh error:", err)
      return res.status(401).json({ error: "Invalid or expired refresh token" })
    }
  }


  module.exports = { signup, login, me, refresh, logout }
