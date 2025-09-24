const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  username: { type: String, required: true, unique: true, lowercase: true, trim: true },
  profilePicture: { type: String, default: "" },
  email: { type: String, unique: true, sparse: true },
  phone: { type: String, unique: true, sparse: true },
  password: { type: String, required: true },
}, { timestamps: true })

module.exports = mongoose.model("User", userSchema)
