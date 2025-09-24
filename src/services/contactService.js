const { Contact, User } = require("../models")

async function getAllContacts(userId) {
  const contacts = await Contact.find({ user: userId })
    .populate("contact", "id name username email profilePicture")
    .lean()
  return contacts.map((c) => c.contact)
}

async function addContact(userId, contactUsername) {
  const contactUser = await User.findOne({ username: contactUsername })
  if (!contactUser) throw new Error("User not found")

  const newContact = new Contact({ user: userId, contact: contactUser._id })
  return await newContact.save()
}

module.exports = { getAllContacts, addContact }
