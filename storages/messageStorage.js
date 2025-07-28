const randomId = () => {
  return crypto.randomUUID().slice(0, 8);
};

class MessageStorage {
    constructor() {
        this.messages = [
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
        this.id = 0;
    }

    addMessage({ text, user }) {
        const newMessage = {
            text: text,
            user: user,
            added: new Date(),
            id: randomId()
        };
        this.messages.push(newMessage);
        return newMessage;
    }

    findMessage(id) {
        return this.messages.find(message => message.id === id);
    }
}

module.exports = new MessageStorage();