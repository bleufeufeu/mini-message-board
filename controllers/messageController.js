const db = require("../db/queries");

async function getMessage(req, res) {
  try {
    const { messageId } = req.params;
    const message = await db.getMessage(messageId);
    if (!message) {
      return res.status(404).send("Message not found");
    }
    res.render("message", { message });
  } catch (err) {
    console.error("Error fetching message:", err);
    res.status(500).send("Server error");
  }
}

module.exports = {
  getMessage,
};
