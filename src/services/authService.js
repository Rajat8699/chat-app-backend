const User = require("../models/User")
const bcrypt = require("bcryptjs")
const {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken
} = require("../utils/jwt")

async function signup({ name, username, email, phone, password, profilePicture }) {
  const exists = await User.findOne({ $or: [{ username }, { email }, { phone }] })
  if (exists) throw new Error("User already exists")

  const hashed = await bcrypt.hash(password, 10)
  const user = await User.create({ name, username, email, phone, password: hashed, profilePicture })

  const accessToken = signAccessToken({ id: user._id })
  const refreshToken = signRefreshToken({ id: user._id })

  return { user, accessToken, refreshToken }
}

async function login({ emailOrUsername, password }) {
  const user = await User.findOne({
    $or: [{ email: emailOrUsername }, { username: emailOrUsername }],
  })
  if (!user) throw new Error("Invalid credentials")

  const valid = await bcrypt.compare(password, user.password)
  if (!valid) throw new Error("Invalid credentials")

  const accessToken = signAccessToken({ id: user._id })
  const refreshToken = signRefreshToken({ id: user._id })

  return { user, accessToken, refreshToken }
}


async function getCurrentUser(accessToken) {
  try {
    const payload = verifyAccessToken(accessToken) // ✅ only access token here
    if (!payload) throw new Error("Invalid token")

    const user = await User.findById(payload.id).select("-password")
    if (!user) throw new Error("User not found")
      
    return user
  } catch (err) {
    throw new Error("Unauthorized: " + err.message)
  }
}

module.exports = { signup, login, getCurrentUser }
