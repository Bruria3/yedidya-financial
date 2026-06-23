import { useEffect, useRef, useState } from 'react';
import { CHAT_SUGGESTIONS, CONTACT } from '../data/constants';
import { useChat } from '../context/ChatContext';
import { sendChatMessage } from '../api';

export default function ChatWidget() {
  const { open, toggleChat, closeChat, openChat } = useChat();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesRef = useRef(null);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{
        type: 'bot',
        text: 'שלום! אני כאן לעזור עם שאלות בסיסיות על חיסכון והשקעות. מה מעניין אתכם?',
      }]);
    }
  }, [open, messages.length]);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const ask = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { type: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);

    try {
      const { answer } = await sendChatMessage(trimmed);
      setMessages((prev) => [...prev, { type: 'bot', text: answer }]);
    } catch {
      setMessages((prev) => [...prev, {
        type: 'bot',
        text: 'מצטער, אירעה שגיאה. נסו שוב או התקשרו לידידיה: 058-325-7779',
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    ask(input);
  };

  return (
    <div className="chat-widget" id="chat">
      <button type="button" className="chat-toggle" aria-label="פתח צ'אט" onClick={toggleChat}>
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
        </svg>
        <span className="chat-badge">שאלו אותי</span>
      </button>

      {!open ? null : (
        <div className="chat-panel">
          <div className="chat-header">
            <div>
              <strong>יועץ וירטואלי</strong>
              <small>ידידיה רזניק — פתרונות פיננסיים</small>
            </div>
            <button type="button" className="chat-close" aria-label="סגור" onClick={closeChat}>×</button>
          </div>
          <div className="chat-messages" ref={messagesRef}>
            {messages.map((msg, i) => (
              <div key={i} className={`chat-msg ${msg.type}`} style={{ whiteSpace: 'pre-line' }}>
                {msg.text}
              </div>
            ))}
            {loading && <div className="chat-msg bot">...</div>}
          </div>
          <div className="chat-suggestions">
            {CHAT_SUGGESTIONS.map((text) => (
              <button key={text} type="button" onClick={() => ask(text)}>
                {text}
              </button>
            ))}
          </div>
          <form className="chat-input" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="שאלו שאלה..."
              autoComplete="off"
              disabled={loading}
            />
            <button type="submit" aria-label="שלח" disabled={loading}>➤</button>
          </form>
          <div className="chat-escalate">
            <p>רוצים לדבר עם ידידיה אישית?</p>
            <a href={`tel:${CONTACT.phoneTel}`} className="btn btn-sm btn-accent">
              התקשרו
            </a>
          </div>
        </div>
      )}
    </div>
  );
}