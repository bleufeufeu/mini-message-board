const db = require("../db/queries");

async function getAllMessages(req, res) {
  const messages = await db.getAllMessages();
  console.log("Messages: ", messages)
  res.render("index", { title: "Mini Messageboard", messages: messages });
}

module.exports = {
    getAllMessages,
};