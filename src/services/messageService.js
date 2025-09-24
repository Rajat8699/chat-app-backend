const Message = require("../models/Message")

async function saveMessage({ senderId, receiverId, content, fileUrl }) {
  const m = new Message({
    sender: senderId,
    receiver: receiverId,
    content: content || "",
    fileUrl: fileUrl || ""
  })
  await m.save()
  return m
}

async function getConversation(userA, userB) {
  return Message.find({
    $or: [
      { sender: userA, receiver: userB },
      { sender: userB, receiver: userA }
    ]
  }).sort({ createdAt: 1 })
}

module.exports = { saveMessage, getConversation }
