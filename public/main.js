const socket = io();
const clientsTotal = document.getElementById("clients-total");
const messageForm = document.getElementById("message-form");
const messageInput = document.getElementById("message-input");
let nameInput;
socket.on("clients-total", (data) => {
  clientsTotal.innerText = `Clients connected: ${data}`;
});

messageForm.addEventListener("submit", (e) => {
  e.preventDefault();
  sendMessage();
});

function sendMessage() {
  const data = {
    name: null,
    message: messageInput.value,
    dateTime: new Date(),
  };
  console.log(messageInput.value);
  socket.emit("message", data);
}

socket.on("sendMessage", (data) => {
  console.log(data);
});
