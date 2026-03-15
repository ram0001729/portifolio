document.addEventListener("DOMContentLoaded", () => {
console.log("Chatbot JS loaded");
  
  const floatBtn = document.getElementById("ai-float-btn");
  const chatbot = document.getElementById("chatbot");
const chatCloseBtn = document.getElementById("chat-close-btn");
  const sendBtn = document.getElementById("send-btn");
  const input = document.getElementById("chat-input");
  const messages = document.getElementById("chat-messages");

  function closeChatbot() {
    if (chatbot) chatbot.classList.add("hidden");
  }

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeChatbot();
  });

  // Safety check
 if (!floatBtn || !chatbot || !chatCloseBtn || !sendBtn || !input || !messages) {
    console.error("Chatbot elements missing");
    return;
  }

  // 🔓 Open / toggle chatbot
  floatBtn.addEventListener("click", () => {
    chatbot.classList.toggle("hidden");
  });

  // ❌ Close chatbot
  chatCloseBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    closeChatbot();
  });

  // Fallback delegation in case icon/text inside the close button is clicked.
  chatbot.addEventListener("click", (e) => {
    if (e.target.closest("#chat-close-btn")) {
      e.preventDefault();
      closeChatbot();
    }
  });
  // ➤ Send message
  sendBtn.addEventListener("click", sendMessage);

  // Enter key support
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
  });

async function sendMessage() {
  const text = input.value.trim();
  if (!text) return;
  resetChatTimer();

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
    const isLiveServer = window.location.port === "5500";
    const isLocalFile = window.location.protocol === "file:";

    const apiCandidates = (isLocalFile || isLiveServer)
      ? ["http://localhost:3000/api/chat"]
      : ["/api/chat", "http://localhost:3000/api/chat"];

    let res = null;
    let lastError = null;
    const statusCodes = [];

    for (const apiUrl of apiCandidates) {
      try {
        const candidateRes = await fetch(apiUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ message: text })
        });

        if (candidateRes.ok) {
          res = candidateRes;
          break;
        }

        statusCodes.push(`${apiUrl} -> ${candidateRes.status}`);
      } catch (error) {
        lastError = error;
      }
    }

    if (!res) {
      if (lastError) {
        throw new Error("Cannot connect to backend on localhost:3000. Start backend/server.js.");
      }

      throw new Error(`Chat API rejected request (${statusCodes.join(", ")}).`);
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
    errDiv.textContent = err.message || "Unable to get response from server";
    messages.appendChild(errDiv);
  }
}


// ⏱️ Auto-clear chat after 10 minutes
const CHAT_CLEAR_TIME = 20 * 60 * 1000; // 20 minutes
// 10 seconds (TEST MODE)

function clearChat() {
  messages.innerHTML = `
    <div class="bot-msg">
      👋 Hi! I’m your AI assistant. Ask me anything.
    </div>
  `;
}

// Start timer on first message
let chatTimer = null;
 
function resetChatTimer() {
  clearTimeout(chatTimer);
  chatTimer = setTimeout(clearChat, CHAT_CLEAR_TIME);
}



});
