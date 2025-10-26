import { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! Ask me about careers, skills, or categories.' }
  ]);

  const chatbotRef = useRef(null);

  const faqs = [
    { q: ['software developer', 'what is software'], a: 'A software developer builds computer applications using code.' },
    { q: ['tech career', 'technology field'], a: 'You can explore careers like Software Developer, Data Scientist, or UI/UX Designer.' },
    { q: ['design career', 'designer skills'], a: 'Graphic Designers need creativity, Adobe tools, and color theory knowledge.' },
    { q: ['marketing'], a: 'Digital Marketing involves SEO, content strategy, and social media engagement.' },
    { q: ['skills for civil'], a: 'Civil Engineers need AutoCAD, project planning, and structural analysis skills.' },
    { q: ['hello', 'hi'], a: 'Hello! How can I guide you today?' },
    { q: ['bye'], a: 'Goodbye! Come back anytime for more guidance.' }
  ];

  const handleSend = () => {
    const userMessage = input.trim();
    if (!userMessage) return;

    setMessages([...messages, { from: 'user', text: userMessage }]);

    const lower = userMessage.toLowerCase();
    const matched = faqs.find(f =>
      f.q.some(keyword => lower.includes(keyword))
    );

    const reply = matched
      ? matched.a
      : "Sorry, I don't understand that. Try asking about software, design, or skills.";

    setMessages(prev => [...prev, { from: 'bot', text: reply }]);
    setInput('');
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (chatbotRef.current && !chatbotRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  return (
    <div className={`chatbot-wrapper`}>
      <div className={`chatbot ${open ? 'open' : ''}`} ref={chatbotRef}>
        <div className="chat-header" onClick={() => setOpen(!open)}>
          💬 {open ? '✖' : ''}
        </div>

        {open && (
          <div className="chat-body">
            <div className="messages">
              {messages.map((m, i) => (
                <div key={i} className={`msg ${m.from}`}>
                  {m.text}
                </div>
              ))}
            </div>
            <div className="input-box">
              <input
                type="text"
                placeholder="Type your question..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <button onClick={handleSend}>Send</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Chatbot;
