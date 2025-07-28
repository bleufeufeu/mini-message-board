const { Router } = require("express");
const messageRouter = Router();

const messageStorage = require("../storages/messageStorage.js")

messageRouter.get("/:messageId", (req, res) => {
  const { messageId } = req.params;
  res.render("message", { message: messageStorage.findMessage(messageId) });
});

module.exports = messageRouter;