const jwt = require("jsonwebtoken")

const JWT_SECRET = process.env.JWT_SECRET || "supersecret"
const REFRESH_SECRET = process.env.REFRESH_SECRET || "refreshsecret"
const ACCESS_EXPIRES = "15m" // short expiry
const REFRESH_EXPIRES = "7d" // long expiry

function signAccessToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: ACCESS_EXPIRES })
}

function signRefreshToken(payload) {
  return jwt.sign(payload, REFRESH_SECRET, { expiresIn: REFRESH_EXPIRES })
}

function verifyAccessToken(token) {
  return jwt.verify(token, JWT_SECRET)
}

function verifyRefreshToken(token) {
  return jwt.verify(token, REFRESH_SECRET)
}

module.exports = {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
}
