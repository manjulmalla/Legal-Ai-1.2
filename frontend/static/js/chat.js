const chatWindow = document.getElementById('chat-window');
const chatForm = document.getElementById('chat-form');
const questionInput = document.getElementById('question-input');

// Scroll to bottom function
function scrollToBottom() {
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

// Simulated AI response function
function getAIResponse(question) {
  const responses = [
    "According to legal guidelines, your rights depend on your location.",
    "Employees are generally protected against wrongful termination.",
    "Check the relevant employment laws in your jurisdiction."
  ];
  const citations = [
    "Constitution of Nepal 2072",
    "Muluki Criminal Code",
    "Muluki Procedure",
    "Evidence Act"
  ];
  const confidence = Math.floor(Math.random() * 50) + 50; // 50-100%

  const text = responses[Math.floor(Math.random() * responses.length)];

  return { text, citations, confidence };
}

// Handle user submitting a question
chatForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const question = questionInput.value.trim();
  if (!question) return;

  // Display user message
  const userMsgDiv = document.createElement('div');
  userMsgDiv.className = 'chat-message user';
  userMsgDiv.innerHTML = `<div class="message">${question}</div>`;
  chatWindow.appendChild(userMsgDiv);
  scrollToBottom();
  questionInput.value = '';

  // Simulate AI thinking delay
  setTimeout(() => {
    const botResponse = getAIResponse(question);

    const botMsgDiv = document.createElement('div');
    botMsgDiv.className = 'chat-message bot';
    let html = `<div class="avatar">⚖️</div><div class="message">${botResponse.text}`;

    // Citations
    if (botResponse.citations.length > 0) {
      html += `<div class="citations"><strong>Citations:</strong><ul>`;
      botResponse.citations.forEach(c => html += `<li>${c}</li>`);
      html += `</ul></div>`;
    }

    // Confidence
    html += `<div class="confidence">Confidence: ${botResponse.confidence}%`;
    if (botResponse.confidence < 70) html += ` ⚠ Consult a lawyer`;
    html += `</div>`;

    html += `</div>`;
    botMsgDiv.innerHTML = html;
    chatWindow.appendChild(botMsgDiv);
    scrollToBottom();
  }, 800); // 0.8s delay to feel natural
});
