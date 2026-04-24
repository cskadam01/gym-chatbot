import { useState } from "react";

type Message = {
  sender: "user" | "bot";
  text: string;
};

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const quickQuestions = [
    "Mikor van nyitva a terem?",
    "Hol található a konditerem?",
    "Mennyi a napijegy ára?",
    "Mennyibe kerül a havi bérlet?",
    "Van lehetőség személyi edzésre?",
    "Milyen fizetési módok vannak?"
  ];

  async function sendMessage() {
    if (!input.trim()) return;

    const newMessages: Message[] = [...messages, { sender: "user" as "user", text: input }];
    setMessages(newMessages);

    const res = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: input }),
    });

    const data = await res.json();

    setMessages([
      ...newMessages,
      {
        sender: "bot",
        text:
          data.response +
          (data.confidence !== undefined
            ? `\n(conf: ${data.confidence.toFixed(2)})`
            : ""),
      },
    ]);

    setInput("");
  }

  function handleQuickQuestion(q: string) {
    setInput(q);
  }

  return (
    <div style={styles.container}>
      <div style={styles.chatBox}>
        
        {/* Gyors kérdések */}
        <div style={styles.quickContainer}>
          {quickQuestions.map((q, i) => (
            <button
              key={i}
              style={styles.quickButton}
              onClick={() => handleQuickQuestion(q)}
            >
              {q}
            </button>
          ))}
        </div>

        {/* Üzenetek */}
        <div style={styles.messages}>
          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                ...styles.message,
                alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
                background: msg.sender === "user" ? "#ff7a3d" : "#f1f1f1",
                color: msg.sender === "user" ? "white" : "#333",
              }}
            >
              {msg.text}
            </div>
          ))}
        </div>

        {/* Input */}
        <div style={styles.inputContainer}>
          <input
            style={styles.input}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Írj valamit..."
          />
          <button style={styles.button} onClick={sendMessage}>
            ➤
          </button>
        </div>

      </div>
    </div>
  );
}

const styles: any = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f7f3f0",
  },
  chatBox: {
    width: "400px",
    height: "600px",
    background: "#ffffff",
    borderRadius: "25px",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },
  quickContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    padding: "10px",
    borderBottom: "1px solid #eee",
  },
  quickButton: {
    background: "#f1f1f1",
    border: "none",
    borderRadius: "15px",
    padding: "6px 10px",
    cursor: "pointer",
    fontSize: "12px",
  },
  messages: {
    flex: 1,
    padding: "15px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    overflowY: "auto",
  },
  message: {
    maxWidth: "70%",
    padding: "10px 14px",
    borderRadius: "18px",
    whiteSpace: "pre-line",
  },
  inputContainer: {
    display: "flex",
    borderTop: "1px solid #e5e5e5",
  },
  input: {
    flex: 1,
    padding: "10px",
    border: "none",
    outline: "none",
  },
  button: {
    padding: "10px 15px",
    border: "none",
    background: "#ff7a3d",
    color: "white",
    cursor: "pointer",
  },
};

export default App;