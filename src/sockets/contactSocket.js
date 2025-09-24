function contactSocket(io, socket, onlineUsers) {
  // Example: notify user when someone adds them
  socket.on("contactRequest", ({ toUserId, requestId }) => {
    const sockets = onlineUsers.get(toUserId)
    if (sockets) {
      for (const sid of sockets) {
        io.to(sid).emit("contactRequest", { requestId, fromUserId: socket.userId })
      }
    }
  })

  // Add more contact-related socket events here
}

module.exports = contactSocket
