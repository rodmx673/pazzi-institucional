// Simple AI assistant using websim chat completions
/* ...existing code... */
let conversationHistory = [];
const messagesEl = document.getElementById("messages");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
/* ...existing code... */
function appendMessage(role, text) {
  const div = document.createElement("div");
  div.className = `msg ${role}`;
  div.textContent = text;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}
/* ...existing code... */
chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;
  appendMessage("user", text);
  chatInput.value = "";

  const userMsg = { role: "user", content: text };
  conversationHistory.push(userMsg);
  conversationHistory = conversationHistory.slice(-10);

  appendMessage("ai", "Pensando...");
  const thinkingEl = messagesEl.lastChild;

  try {
    const completion = await websim.chat.completions.create({
      messages: [
        { role: "system", content: "Eres un asistente escolar que responde de forma clara y concisa en español." },
        ...conversationHistory,
      ],
    });
    thinkingEl.textContent = completion.content;
    conversationHistory.push(completion);
  } catch (err) {
    thinkingEl.textContent = "Error al obtener respuesta. Intenta nuevamente.";
  }
});
/* ...existing code... */

