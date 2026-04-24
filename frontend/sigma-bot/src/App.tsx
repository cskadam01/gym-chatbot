import { useState } from "react";
import "./App.css";

type Message = {
  sender: "user" | "bot";
  text: string;
  time: string;
};

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [showIntro, setShowIntro] = useState(true);

  const quickQuestions = [
    "Mikor van nyitva a terem?",
    "Hol található a konditerem?",
    "Mennyi a napijegy ára?",
    "Mennyibe kerül a havi bérlet?",
    "Van lehetőség személyi edzésre?",
    "Milyen fizetési módok vannak?"
  ];

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString('hu-HU', { hour: '2-digit', minute: '2-digit' });
  };

  const getTodayDate = () => {
    const date = new Date();
    const month = date.toLocaleDateString('en-US', { month: 'long' });
    const day = date.getDate();
    let suffix = "th";
    if (day % 10 === 1 && day !== 11) suffix = "st";
    else if (day % 10 === 2 && day !== 12) suffix = "nd";
    else if (day % 10 === 3 && day !== 13) suffix = "rd";
    return `${month} ${day}${suffix}`;
  };

  async function sendMessage() {
    if (!input.trim()) return;
    const currentTime = getCurrentTime();
    const newMessages: Message[] = [...messages, { sender: "user", text: input, time: currentTime }];
    setMessages(newMessages);
    setInput("");
    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });
      const data = await res.json();
      const botTime = getCurrentTime();
      setMessages([
        ...newMessages,
        {
          sender: "bot",
          text: data.response + (data.confidence !== undefined ? `\n(conf: ${data.confidence.toFixed(2)})` : ""),
          time: botTime
        },
      ]);
    } catch (error) {
      console.error("Hiba a lekérés során:", error);
    }
  }

  return (
    <div className="container">
      <div className="chat-box">
        
        {/* Kezdőképernyő (Intro Screen) */}
        <div className={`intro-screen ${!showIntro ? "slide-out" : ""}`}>
          <div className="intro-top">
            <img src="/logo_big.png" alt="Big Gym Logo" className="intro-logo" />
            <h1 className="intro-title">GYM Chat Bot</h1>
          </div>
          
          <div className="intro-bottom">
            <div className="intro-text-wrapper">
              <p className="intro-text">
                Gyakran ismételt<br />
                kérdésekben<br />
                szívesen segítek
              </p>
            </div>
            
            <button className="intro-next-button" onClick={() => setShowIntro(false)}>
              <img src="/next_button.png" alt="Tovább" className="next-icon" />
            </button>
          </div>
        </div>

        {/* --- A CHAT FELÜLET (Fejléc, gombok, üzenetek, input) --- */}
        <div className="chat-header">
          <img src="/logo_mini.png" alt="Gym Bot Logo" className="header-logo" />
          <h1 className="header-title">GYM Chat Bot</h1>
        </div>

        <div className="quick-container">
          {quickQuestions.map((q, i) => (
            <button key={i} className="quick-button" onClick={() => setInput(q)}>
              {q}
            </button>
          ))}
        </div>

        <div className="messages">
          <div className="date-separator">{getTodayDate()}</div>
          {messages.map((msg, i) => (
            <div key={i} className={`message ${msg.sender}`}>
              <span className="message-text">{msg.text}</span>
              <span className="timestamp">{msg.time}</span>
            </div>
          ))}
        </div>

        <div className="input-wrapper">
          <div className="input-container">
            <input
              className="input-field"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Írj nekünk..."
            />
            <button className="send-button" onClick={sendMessage}>
              <img src="/send_icon.png" alt="Küldés" className="send-icon" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;