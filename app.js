const TELEGRAM_LINK = "https://t.me/Frontend_code_07";

function goTelegram() {
  window.open(TELEGRAM_LINK, "_blank");
}
let messages = JSON.parse(localStorage.getItem("messages")) || [];

function saveMessages() {
  localStorage.setItem("messages", JSON.stringify(messages));
}

function renderMessages() {
  const box = document.getElementById("messages");
  box.innerHTML = "";

  messages.forEach((msg, index) => {
    box.innerHTML += `
      <div class="message">
        <strong>${msg.name}</strong>
        <p>${msg.text}</p>
        <button onclick="deleteMessage(${index})">O‘chirish</button>
      </div>
    `;
  });
}

function addMessage() {
  const name = document.getElementById("username").value;
  const text = document.getElementById("message").value;

  if (!name || !text) return alert("Ism va xabar yozing!");

  messages.push({ name, text });
  saveMessages();
  renderMessages();

  document.getElementById("message").value = "";
}

function deleteMessage(index) {
  messages.splice(index, 1);
  saveMessages();
  renderMessages();
}

renderMessages();
