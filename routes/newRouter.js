const { Router } = require("express");
const newRouter = Router();

const newController = require("../controllers/newController.js")

const messageStorage = require("../storages/messageStorage.js");

newRouter.get("/", (req, res) => {
  res.render("form", { title: "Mini Messageboard" });
});

newRouter.post("/", newController.addMessage);

module.exports = newRouter;