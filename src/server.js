require("dotenv").config()
const http = require("http")
const app = require("./app")
const { connectDB } = require("./config/db")
const { initSocket } = require("./sockets")

const PORT = process.env.PORT || 3001

// connect DB
connectDB()

// create HTTP + socket server
const server = http.createServer(app)
initSocket(server) // ✅ attach socket logic

server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})
