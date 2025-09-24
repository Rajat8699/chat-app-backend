const mongoose = require("mongoose")
const ContactRequest = require("../models/ContactRequest")
const User = require("../models/User")
const Contact = require("../models/Contact")

async function sendRequest(fromId, toUsername) {
  // validate target user
  const to = await User.findOne({ username: toUsername })
  if (!to) {
    const e = new Error("Target user not found")
    e.status = 404
    throw e
  }
  if (to._id.toString() === fromId.toString()) {
    const e = new Error("Cannot send request to yourself")
    e.status = 400
    throw e
  }
  // check already contact
  const already = await Contact.findOne({ user: fromId, contact: to._id })
  if (already) {
    const e = new Error("User already in contacts")
    e.status = 400
    throw e
  }
  // create or error if existing pending request
  const existing = await ContactRequest.findOne({ from: fromId, to: to._id })
  if (existing) {
    const e = new Error("Contact request already exists")
    e.status = 400
    throw e
  }
  const req = new ContactRequest({ from: fromId, to: to._id })
  await req.save()
  return req
}

async function respondRequest(requestId, currentUserId, action) {
  const req = await ContactRequest.findById(requestId)
  if (!req) {
    const e = new Error("Request not found"); e.status = 404; throw e
  }
  // only the 'to' user can respond
  if (req.to.toString() !== currentUserId.toString()) {
    const e = new Error("Not authorized to respond"); e.status = 403; throw e
  }
  if (!["accept", "reject"].includes(action)) {
    const e = new Error("Invalid action"); e.status = 400; throw e
  }
  req.status = action === "accept" ? "accepted" : "rejected"
  await req.save()

  if (action === "accept") {
    // create mutual contact entries (optional: make one-sided - here we do user->contact and contact->user)
    const contactA = new Contact({ user: req.from, contact: req.to })
    const contactB = new Contact({ user: req.to, contact: req.from })
    // use try/catch to ignore duplicate unique index errors
    try { await contactA.save() } catch (err) { /* ignore unique error */ }
    try { await contactB.save() } catch (err) { /* ignore unique error */ }
  }
  return req
}

async function getPendingRequests(userId) {
  // requests where current user is the recipient
  return ContactRequest.find({ to: userId, status: "pending" }).populate("from", "id name username email profilePicture").lean()
}

module.exports = { sendRequest, respondRequest, getPendingRequests }
