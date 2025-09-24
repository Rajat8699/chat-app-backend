const { contactRequestService } = require("../services")

async function sendRequest(req, res, next) {
  try {
    const fromId = req.user.id
    const { toUsername } = req.body
    const result = await contactRequestService.sendRequest(fromId, toUsername)
    res.json(result)
  } catch (err) {
    next(err)
  }
}

async function respondRequest(req, res, next) {
  try {
    const userId = req.user.id
    const { requestId, action } = req.body
    const result = await contactRequestService.respondRequest(requestId, userId, action)
    res.json(result)
  } catch (err) {
    next(err)
  }
}

async function getPending(req, res, next) {
  try {
    const userId = req.user.id
    const list = await contactRequestService.getPendingRequests(userId)
    res.json(list)
  } catch (err) {
    next(err)
  }
}

module.exports = { sendRequest, respondRequest, getPending }
