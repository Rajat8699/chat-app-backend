const express = require("express")
const router = express.Router()
const auth = require("../middlewares/authMiddleware")
const ctrl = require("../controllers/contactController")

router.get("/get-all", auth, ctrl.getContacts)
router.post("/add", auth, ctrl.addContact) // body: { username }

module.exports = router
