const { messageService } = require("../services")

async function sendMessageHTTP(req, res, next) {
  try {
    const senderId = req.user.id
    const { receiverUsername, content } = req.body
    // find receiver id by username to save (we assume route checks contact)
    const User = require("../models/User")
    const receiver = await User.findOne({ username: receiverUsername })
    if (!receiver) { return res.status(404).json({ error: "Receiver not found" }) }

    const msg = await messageService.saveMessage({ senderId, receiverId: receiver._id, content, fileUrl: req.file ? `/uploads/${req.file.filename}` : "" })
    res.status(201).json(msg)
  } catch (err) {
    next(err)
  }
}

  async function getConversation(req, res, next) {
    try {
      const userA = req.user.id
      const { withUsername } = req.query
      const User = require("../models/User")

      if (!withUsername) {
        return res.status(400).json({ error: "withUsername is required" })
      }

      const userB = await User.findOne({ username: withUsername })
      if (!userB) return res.status(404).json({ error: "User not found" })

      const conv = await messageService.getConversation(userA, userB._id)
      
      res.json(conv)
    } catch (err) {
      next(err)
    }
  }

module.exports = { sendMessageHTTP, getConversation }
