'use client';

import { useState } from 'react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! Welcome to DoctorsIn. How can I help you today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setMessages([...messages, { text: input, sender: 'user' }]);
    setInput('');
    
    setTimeout(() => {
      setMessages(prev => [...prev, { text: "Thank you for reaching out. A support representative will be with you shortly, or you can try searching our database of verified doctors above!", sender: 'bot' }]);
    }, 1000);
  };

  return (
    <>
      {isOpen && (
        <div style={{
          position: 'fixed', bottom: '90px', right: '20px', width: '350px',
          backgroundColor: 'var(--surface)', borderRadius: '1rem',
          boxShadow: 'var(--shadow-lg)', zIndex: 1000, overflow: 'hidden',
          border: '1px solid var(--border)', display: 'flex', flexDirection: 'column',
          height: '450px'
        }}>
          <div style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontSize: '1.125rem', fontFamily: 'var(--font-outfit)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>💬</span> DoctorsIn Support
            </h3>
            <button onClick={() => setIsOpen(false)} style={{ color: 'white', fontSize: '1.5rem', lineHeight: 1 }}>&times;</button>
          </div>
          
          <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', backgroundColor: 'var(--surface-low)' }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '80%' }}>
                <div style={{
                  backgroundColor: msg.sender === 'user' ? 'var(--primary)' : 'var(--card)',
                  color: msg.sender === 'user' ? 'white' : 'var(--foreground)',
                  padding: '0.75rem 1rem',
                  borderRadius: msg.sender === 'user' ? '1rem 1rem 0 1rem' : '1rem 1rem 1rem 0',
                  fontSize: '0.875rem',
                  boxShadow: 'var(--shadow-sm)',
                  border: msg.sender === 'user' ? 'none' : '1px solid var(--border)'
                }}>
                  {msg.text}
                </div>
                <div style={{ fontSize: '0.625rem', color: 'var(--muted)', marginTop: '0.25rem', textAlign: msg.sender === 'user' ? 'right' : 'left' }}>
                  {msg.sender === 'user' ? 'You' : 'Support Bot'} • Just now
                </div>
              </div>
            ))}
          </div>
          
          <form onSubmit={handleSend} style={{ display: 'flex', padding: '1rem', borderTop: '1px solid var(--border)', backgroundColor: 'var(--surface)' }}>
            <input 
              type="text" 
              placeholder="Type your message..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{ flex: 1, padding: '0.75rem', borderRadius: '2rem', border: '1px solid var(--border)', outline: 'none', backgroundColor: 'var(--surface-low)', color: 'var(--foreground)' }}
            />
            <button type="submit" style={{ backgroundColor: 'var(--primary)', color: 'white', width: '40px', height: '40px', borderRadius: '50%', marginLeft: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            </button>
          </form>
        </div>
      )}

      <button onClick={() => setIsOpen(!isOpen)} style={{
        position: 'fixed', bottom: '20px', right: '20px', width: '60px', height: '60px',
        backgroundColor: 'var(--primary)', color: 'white', borderRadius: '50%',
        boxShadow: 'var(--shadow-lg)', zIndex: 1000, display: 'flex',
        alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem',
        transition: 'transform 0.2s ease', transform: isOpen ? 'scale(0.9)' : 'scale(1)'
      }}>
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        ) : (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
        )}
      </button>
    </>
  );
}
