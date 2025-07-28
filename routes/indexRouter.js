const { Router } = require("express");
const indexRouter = Router();

const messageStorage = require("../storages/messageStorage.js")

indexRouter.get("/", (req, res) => {
  res.render("index", { title: "Mini Messageboard", messages: messageStorage.messages });
});

module.exports = indexRouter;