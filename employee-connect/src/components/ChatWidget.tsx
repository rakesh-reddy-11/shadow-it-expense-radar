import { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showCallout, setShowCallout] = useState(true);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! Welcome to TWIXES Luxury Support. How can I help you today?' },
  ]);
  const [inputText, setInputText] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = inputText;
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setInputText('');

    setTimeout(() => {
      let botReply = 'Thank you for your message! Our luxury fashion consultant will assist you with sizing, express delivery, and payment options.';
      if (userMsg.toLowerCase().includes('size')) {
        botReply = 'Our sizes follow international standard sizing (S, M, L, XL / 30, 32, 34, 36). Check out our Size Guide on any product page!';
      } else if (userMsg.toLowerCase().includes('delivery') || userMsg.toLowerCase().includes('pincode')) {
        botReply = 'Express Delivery delivers within 72 hours across India! Enter your 6-digit Pincode on any product page for live estimates.';
      } else if (userMsg.toLowerCase().includes('upi') || userMsg.toLowerCase().includes('pay')) {
        botReply = 'We accept Google Pay, PhonePe, Paytm, BHIM, direct UPI ID, Credit/Debit Cards, and Cash on Delivery!';
      }
      setMessages((prev) => [...prev, { sender: 'bot', text: botReply }]);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Floating Callout Bubble matching screenshots */}
      {showCallout && !isOpen && (
        <div className="mb-2 bg-white text-black text-xs font-semibold px-4 py-2 rounded-2xl shadow-xl border border-gray-200 flex items-center gap-2 animate-bounce">
          <span>Hi, How can I help you?</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowCallout(false);
            }}
            className="text-gray-400 hover:text-gray-700 ml-1"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Expanded Chat Box */}
      {isOpen ? (
        <div className="bg-card text-card-foreground border border-border w-80 sm:w-96 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-96 animate-fade-in">
          
          {/* Header */}
          <div className="bg-black text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider">TWIXES Luxury Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-xl ${
                    msg.sender === 'user'
                      ? 'bg-primary text-primary-foreground font-medium rounded-br-none'
                      : 'bg-secondary text-foreground rounded-bl-none border border-border/40'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input Footer */}
          <form onSubmit={handleSend} className="p-2 border-t border-border flex gap-2 bg-card">
            <input
              type="text"
              placeholder="Ask about size, delivery, UPI..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-background text-xs border border-border rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <Button type="submit" size="icon" className="h-9 w-9 rounded-xl bg-black text-white hover:bg-neutral-800">
              <Send className="w-3.5 h-3.5" />
            </Button>
          </form>
        </div>
      ) : (
        /* Floating Circular Chat Button matching screenshots */
        <button
          onClick={() => {
            setIsOpen(true);
            setShowCallout(false);
          }}
          className="w-13 h-13 rounded-full bg-black text-white flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all"
          aria-label="Help Chat"
        >
          <MessageSquare className="w-6 h-6 fill-current text-white" />
        </button>
      )}

    </div>
  );
};

export default ChatWidget;
