const express = require("express");
const path = require("node:path");
const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

const randomId = () => {
  return crypto.randomUUID().slice(0, 8);
};

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
    id: randomId()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
    id: randomId()
  }
];

app.get("/", (req, res) => {
  res.render("index", { title: "Mini Messageboard", messages: messages });
});

app.get("/new", (req, res) => {
  res.render("form", { title: "Mini Messageboard" });
});

app.post("/new", (req, res) => {
  const { messageText, messageUser } = req.body;
  messages.push( { text: messageText, user: messageUser, added: new Date(), id: randomId() });
  res.redirect("/");
});

app.get("/:messageId", (req, res) => {
    const { messageId } = req.params;
  res.render("message", { message: messages.find((message) => message.id === messageId) });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`My first Express app - listening on port ${PORT}!`);
});