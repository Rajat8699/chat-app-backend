const { Server } = require("socket.io")
const jwt = require("jsonwebtoken")
const chatSocket = require("./chatSocket")
const contactSocket = require("./contactSocket")

const onlineUsers = new Map()

function initSocket(server) {
  const io = new Server(server, {
    cors: {
      origin: process.env.FRONTEND_ORIGIN || "http://localhost:3000",
      methods: ["GET", "POST"],
      credentials: true,
    },
  })

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token
    if (!token) return next(new Error("Authentication error: No token"))

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      socket.userId = decoded.id
      next()
    } catch (err) {
      next(new Error("Authentication error: Invalid token"))
    }
  })

  io.on("connection", (socket) => {
    console.log(`✅ Socket connected: ${socket.id}, userId: ${socket.userId}`)

    // Track online users
    const list = onlineUsers.get(socket.userId) || new Set()
    list.add(socket.id)
    onlineUsers.set(socket.userId, list)

    // Register modular socket handlers
    chatSocket(io, socket, onlineUsers)
    contactSocket(io, socket, onlineUsers)

    socket.on("disconnect", () => {
      const uid = socket.userId
      if (uid) {
        const set = onlineUsers.get(uid)
        if (set) {
          set.delete(socket.id)
          if (set.size === 0) onlineUsers.delete(uid)
          else onlineUsers.set(uid, set)
        }
      }
      console.log(`❌ Socket disconnected: ${socket.id}`)
    })
  })

  return io
}

module.exports = { initSocket }
