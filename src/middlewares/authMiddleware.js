const { verifyAccessToken, verifyRefreshToken, signAccessToken } = require("../utils/jwt")
const User = require("../models/User")

async function authMiddleware(req, res, next) {
  try {
    const header = req.headers.authorization
    const refreshToken = req.cookies?.refreshToken || req.headers["x-refresh-token"]

    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Unauthorized" })
    }

    const token = header.split(" ")[1]

    let decoded
    try {
      decoded = verifyAccessToken(token)
    } catch (err) {
      // Access token expired → try refresh
      if (!refreshToken) {
        return res.status(401).json({ error: "Access token expired. No refresh token provided." })
      }

      try {
        const refreshDecoded = verifyRefreshToken(refreshToken)
        const user = await User.findById(refreshDecoded.id)
        if (!user) return res.status(401).json({ error: "Unauthorized" })

        // issue new access token
        const newAccessToken = signAccessToken({ id: user._id, username: user.username })

        // send new access token back so frontend can update it
        res.setHeader("x-access-token", newAccessToken)

        req.user = { id: user._id.toString(), username: user.username }
        return next()
      } catch (refreshErr) {
        return res.status(401).json({ error: "Invalid refresh token" })
      }
    }

    // If access token is still valid
    const user = await User.findById(decoded.id)
    if (!user) return res.status(401).json({ error: "Unauthorized" })

    req.user = { id: user._id.toString(), username: user.username }
    next()
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" })
  }
}

module.exports = authMiddleware
