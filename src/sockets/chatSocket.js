const { messageService } = require("../services")

function chatSocket(io, socket, onlineUsers) {
  socket.on("privateMessage", async ({ receiverId, content, fileUrl }) => {
    try {
      const saved = await messageService.saveMessage({
        senderId: socket.userId,
        receiverId,
        content,
        fileUrl,
      })

      // Send to receiver sockets
      const receiverSockets = onlineUsers.get(receiverId)
      if (receiverSockets) {
        for (const sid of receiverSockets) {
          io.to(sid).emit("privateMessage", saved)
        }
      }

      // Send back to sender
      const senderSockets = onlineUsers.get(socket.userId)
      if (senderSockets) {
        for (const sid of senderSockets) {
          io.to(sid).emit("privateMessage", saved)
        }
      }
    } catch (err) {
      console.error("❌ Error on privateMessage:", err)
    }
  })
}

module.exports = chatSocket
