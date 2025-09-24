const express = require("express")
const router = express.Router()
const auth = require("../middlewares/authMiddleware")
const ctr = require("../controllers/contactRequestController")

router.use(auth)

router.post("/send", ctr.sendRequest)          // body: { toUsername }
router.post("/respond", ctr.respondRequest)    // body: { requestId, action: "accept"|"reject" }
router.get("/pending", ctr.getPending)

module.exports = router
