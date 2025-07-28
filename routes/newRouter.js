const { Router } = require("express");
const newRouter = Router();

const messageStorage = require("../storages/messageStorage.js");

newRouter.get("/", (req, res) => {
  res.render("form", { title: "Mini Messageboard" });
});

newRouter.post("/", (req, res) => {
  const { messageText, messageUser } = req.body;
  messageStorage.addMessage({ text: messageText, user: messageUser });
  res.redirect("/");
});

module.exports = newRouter;