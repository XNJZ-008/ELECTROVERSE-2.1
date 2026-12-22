
import { useState } from "react";
import "./Tutor.css";

export default function Tutor() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Electro AI is online. Ask me anything about electronics, circuits, semiconductors or engineering."
    }
  ]);
  const [loading, setLoading] = useState(false);

  async function sendMessage(e) {
    e.preventDefault();

    const message = question.trim();
    if (!message || loading) return;

    setMessages(prev => [...prev, { role: "user", text: message }]);
    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:3001/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI request failed");
      }

      setMessages(prev => [
        ...prev,
        { role: "ai", text: data.reply || "No response received." }
      ]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        { role: "ai", text: "Connection error: " + error.message }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="electro-tutor">
      <div className="electro-tutor-heading">
        <div>
          <span className="electro-status">● SYSTEM ONLINE</span>
          <h2>Electro AI Tutor</h2>
          <p>Your personal electronics learning assistant</p>
        </div>
        <div className="electro-ai-icon">AI</div>
      </div>

      <div className="electro-chat">
        {messages.map((msg, index) => (
          <div key={index} className={`electro-message ${msg.role}`}>
            <span className="electro-message-label">
              {msg.role === "ai" ? "ELECTRO AI" : "YOU"}
            </span>
            <p>{msg.text}</p>
          </div>
        ))}

        {loading && (
          <div className="electro-message ai">
            <span className="electro-message-label">ELECTRO AI</span>
            <p>Thinking...</p>
          </div>
        )}
      </div>

      <form className="electro-chat-form" onSubmit={sendMessage}>
        <input
          value={question}
          onChange={e => setQuestion(e.target.value)}
          placeholder="Ask an electronics question..."
          disabled={loading}
        />
        <button type="submit" disabled={loading || !question.trim()}>
          {loading ? "..." : "SEND ↗"}
        </button>
      </form>

      <div className="electro-tutor-footer">
        POWERED BY GOOGLE GEMINI
      </div>
    </section>
  );
}
