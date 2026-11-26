const socket = io("http://localhost:3000");

let username = "";

function joinChat() {

    username =
        document.getElementById("username").value;

    if (!username) return;

    socket.emit("join", username);

    document.querySelector(".join").style.display =
        "none";

    document.getElementById("chatContainer").style.display =
        "block";
}

function sendMessage() {

    const input =
        document.getElementById("messageInput");

    socket.emit("chatMessage", input.value);

    input.value = "";
}

socket.on("message", data => {

    const msg =
        document.createElement("div");

    msg.innerHTML =
      `<b>${data.user}</b>: ${data.text}`;

    document.getElementById("messages")
        .appendChild(msg);
});

socket.on("users", users => {

    document.getElementById("users").innerHTML =
        users.map(u => u.username).join("<br>");
});
