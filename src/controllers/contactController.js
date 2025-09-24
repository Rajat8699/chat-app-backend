const { contactService } = require("../services")

async function getContacts(req, res, next) {
  try {
    const userId = req.user.id
    const contacts = await contactService.getAllContacts(userId)
    res.json(contacts)
  } catch (err) {
    next(err)
  }
}

async function addContact(req, res, next) {
  try {
    const userId = req.user.id
    const { username } = req.body
    const newContact = await contactService.addContact(userId, username)
    res.status(201).json(newContact)
  } catch (err) {
    next(err)
  }
}

module.exports = { getContacts, addContact }
