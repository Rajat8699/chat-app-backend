const express = require("express")
const router = express.Router()
const auth = require("../middlewares/authMiddleware")
const upload = require("../middlewares/uploadMiddleware")
const ctrl = require("../controllers/messageController")

router.get("/conversation", auth, ctrl.getConversation) // query: ?withUsername=...
router.post("/send", auth, upload.single("file"), ctrl.sendMessageHTTP) // body: { receiverUsername, content } + optional file

module.exports = router
