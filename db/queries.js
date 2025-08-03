const pool = require("./pool");

async function getAllMessages() {
  const { rows } = await pool.query("SELECT * FROM messages");
  return rows;
}

async function getMessage(messageId) {
  const { rows } = await pool.query("SELECT * FROM messages WHERE id=$1", [messageId]);
  return rows[0];
}


async function insertMessage(name, text) {
  await pool.query("INSERT INTO messages (name, text) VALUES ($1, $2)", [name, text]);
}

module.exports = {
  getAllMessages,
  getMessage,
  insertMessage
};
