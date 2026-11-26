const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");

const app = express();

app.use(express.static(__dirname));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

let users = [];

io.on("connection", (socket) => {

    socket.on("join", (username) => {

        users.push({
            id: socket.id,
            username
        });

        io.emit("users", users);

        io.emit("message", {
            user: "System",
            text: `${username} joined the chat`
        });
    });

    socket.on("chatMessage", (msg) => {

        const user = users.find(
            u => u.id === socket.id
        );

        io.emit("message", {
            user: user ? user.username : "Unknown",
            text: msg
        });
    });

    socket.on("disconnect", () => {

        const user = users.find(
            u => u.id === socket.id
        );

        users = users.filter(
            u => u.id !== socket.id
        );

        io.emit("users", users);

        if (user) {
            io.emit("message", {
                user: "System",
                text: `${user.username} left`
            });
        }
    });
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
