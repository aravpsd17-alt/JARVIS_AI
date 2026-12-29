
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const micBtn = document.getElementById("micBtn");
const messages = document.getElementById("chatMessages");
const statusText = document.getElementById("status");

// Add a message to the chat
function addMessage(text, sender) {
  const message = document.createElement("div");
  message.className = `message ${sender}-message`;
  message.textContent = text;

  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
}

// Speak using the browser's speech engine
function speak(text) {
  if (!("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(text);
  speech.rate = 0.95;
  speech.pitch = 0.85;
  speech.volume = 1;

  window.speechSynthesis.speak(speech);
}

// Temporary demonstration AI
function getResponse(command) {
  const text = command.toLowerCase();

  if (text.includes("hello") || text.includes("hi")) {
    return "Hello, Sir. All systems are operational.";
  }

  if (text.includes("your name")) {
    return "I am JARVIS, your personal AI assistant.";
  }

  if (text.includes("time")) {
    return "The current time is " +
      new Date().toLocaleTimeString();
  }

  if (text.includes("date")) {
    return "Today's date is " +
      new Date().toLocaleDateString();
  }

  if (text.includes("who are you")) {
    return "I am JARVIS. Just A Rather Very Intelligent System.";
  }

  return "Command received, Sir. My AI brain is currently awaiting integration.";
}

// Process a command
function sendMessage() {
  const command = input.value.trim();

  if (!command) return;

  addMessage(command, "user");
  input.value = "";

  statusText.textContent = "PROCESSING COMMAND...";

  const response = getResponse(command);

  setTimeout(() => {
    addMessage(response, "jarvis");
    speak(response);
    statusText.textContent = "All systems operational.";
  }, 500);
}

// Button and keyboard controls
sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    sendMessage();
  }
});

// Voice recognition
const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();

  recognition.lang = "en-NZ";
  recognition.continuous = false;
  recognition.interimResults = false;

  micBtn.addEventListener("click", () => {
    try {
      statusText.textContent = "LISTENING...";
      recognition.start();
    } catch (error) {
      statusText.textContent = "VOICE SYSTEM BUSY.";
    }
  });

  recognition.onresult = (event) => {
    const transcript =
      event.results[0][0].transcript;

    input.value = transcript;
    sendMessage();
  };

  recognition.onerror = () => {
    statusText.textContent =
      "VOICE ERROR. CHECK MICROPHONE PERMISSION.";
  };

  recognition.onend = () => {
    if (statusText.textContent === "LISTENING...") {
      statusText.textContent = "All systems operational.";
    }
  };

} else {
  micBtn.disabled = true;
  micBtn.title = "Speech recognition is not supported";
}
