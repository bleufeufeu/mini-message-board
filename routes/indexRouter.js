const { Router } = require("express");
const indexRouter = Router();

const indexController = require("../controllers/indexController.js");
const messageStorage = require("../storages/messageStorage.js");

console.log('indexController:', indexController);

indexRouter.get("/", indexController.getAllMessages);

module.exports = indexRouter;