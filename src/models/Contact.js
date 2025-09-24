const mongoose = require("mongoose")

const contactSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  contact: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
}, { timestamps: true })

// ensure a user cannot add same contact twice
contactSchema.index({ user: 1, contact: 1 }, { unique: true })

module.exports = mongoose.model("Contact", contactSchema)
