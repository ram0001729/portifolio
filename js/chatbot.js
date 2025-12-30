document.addEventListener("DOMContentLoaded", () => {
console.log("Chatbot JS loaded");
  
  const floatBtn = document.getElementById("ai-float-btn");
  const chatbot = document.getElementById("chatbot");
  const closeBtn = document.getElementById("chat-close-btn");
  const sendBtn = document.getElementById("send-btn");
  const input = document.getElementById("chat-input");
  const messages = document.getElementById("chat-messages");
document.addEventListener("keydown", e => {
  if (e.key === "Escape") chatbot.classList.add("hidden");
});

  // Safety check
  if (!floatBtn || !chatbot || !closeBtn || !sendBtn || !input || !messages) {
    console.error("Chatbot elements missing");
    return;
  }

  // 🔓 Open / toggle chatbot
  floatBtn.addEventListener("click", () => {
    chatbot.classList.toggle("hidden");
  });

  // ❌ Close chatbot
  closeBtn.addEventListener("click", () => {
    chatbot.classList.add("hidden");
  });

  // ➤ Send message
  sendBtn.addEventListener("click", sendMessage);

  // Enter key support
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
  });

async function sendMessage() {
      startChatTimer(); 
  const text = input.value.trim();
  if (!text) return;

  // User message
  const userDiv = document.createElement("div");
  userDiv.className = "user-msg";
  userDiv.textContent = text;
  messages.appendChild(userDiv);

  input.value = "";
  messages.scrollTop = messages.scrollHeight;

  // Typing indicator (optional but useful)
  const typing = document.createElement("div");
  typing.className = "bot-msg";
  typing.textContent = "Typing...";
  messages.appendChild(typing);
  messages.scrollTop = messages.scrollHeight;

  try {
    const res = await fetch("http://localhost:3000/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: text })
    });

    if (!res.ok) {
      throw new Error("Server error");
    }

    const data = await res.json();

    // Remove typing
    typing.remove();

    // Bot reply
    const botDiv = document.createElement("div");
    botDiv.className = "bot-msg";
    botDiv.textContent = data.reply || "No reply received";
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;

  } catch (err) {
    typing.remove();
    console.error("Chat error:", err);

    const errDiv = document.createElement("div");
    errDiv.className = "bot-msg";
    errDiv.textContent = "⚠️ Unable to get response from server";
    messages.appendChild(errDiv);
  }
}


// ⏱️ Auto-clear chat after 10 minutes
const CHAT_CLEAR_TIME = 10 * 1000; // 10 seconds (TEST MODE)

function clearChat() {
  messages.innerHTML = `
    <div class="bot-msg">
      👋 Hi! I’m your AI assistant. Ask me anything.
    </div>
  `;
}

// Start timer on first message
let chatTimer = null;
 
function startChatTimer() {
  if (chatTimer) return; // already running
  chatTimer = setTimeout(clearChat, CHAT_CLEAR_TIME);
}



});
