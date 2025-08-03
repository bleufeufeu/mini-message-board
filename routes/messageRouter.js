const { Router } = require("express");
const messageRouter = Router();

const messageController = require("../controllers/messageController.js")
const messageStorage = require("../storages/messageStorage.js")

messageRouter.get("/:messageId", messageController.getMessage);

module.exports = messageRouter;