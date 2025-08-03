const db = require("../db/queries");

async function addMessage(req, res) {
    const { messageText, messageUser } = req.body;
    await db.insertMessage(messageUser, messageText);
    res.redirect("/");
}

module.exports = {
    addMessage,
}