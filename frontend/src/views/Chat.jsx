import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Send, 
  Paperclip, 
  X, 
  BookOpen, 
  Menu, 
  MessageSquare,
  FileText,
  User,
  Bot
} from 'lucide-react';
import { Button } from '../components/Button';
import { sendMessage } from '../services/studyService';
import './Chat.css';

export function Chat() {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Welcome to StudyTrack! 🎓

I'm your AI-powered study assistant. I can help you:

📚 **Learn Any Topic** - Ask me to explain anything
✨ **Simple Summaries** - Get easy-to-understand explanations  
📝 **Take Quizzes** - Test your knowledge
📄 **Upload Documents** - I'll analyze your study materials

**How to use:**
1. Type your question below
2. Or attach a file to analyze
3. Press send or hit Enter

Try asking: "How does photosynthesis work?" or "Explain machine learning"

What would you like to learn today?`,
      timestamp: new Date().toISOString()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [attachments, setAttachments] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() && attachments.length === 0) return;
    
    const userMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      attachments: [...attachments],
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    
    try {
      const allMessages = [...messages, userMessage];
      const response = await sendMessage(allMessages, attachments);
      setMessages(prev => [...prev, response]);
    } catch {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: 'Sorry, something went wrong. Please try again.',
        timestamp: new Date().toISOString()
      }]);
    } finally {
      setLoading(false);
      setAttachments([]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    const newAttachments = files.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      file
    }));
    setAttachments(prev => [...prev, ...newAttachments]);
    e.target.value = '';
  };

  const removeAttachment = (id) => {
    setAttachments(prev => prev.filter(a => a.id !== id));
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="chat-layout">
      <aside className={`chat-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <Link to="/" className="sidebar-brand">
            <BookOpen size={20} />
            <span>StudyTrack</span>
          </Link>
          <button className="sidebar-toggle" onClick={() => setSidebarOpen(false)}>
            <X size={18} />
          </button>
        </div>
        
        <Link to="/chat" className="sidebar-btn">
          <MessageSquare size={18} />
          <span>New Chat</span>
        </Link>
        
        <div className="sidebar-section">
          <h4>Recent Chats</h4>
          <div className="sidebar-list">
            <button className="sidebar-item active">
              <MessageSquare size={16} />
              <span>Photosynthesis</span>
            </button>
            <button className="sidebar-item">
              <MessageSquare size={16} />
              <span>Python Basics</span>
            </button>
          </div>
        </div>
        
        <div className="sidebar-footer">
          <Link to="/login" className="sidebar-link">
            <User size={16} />
            <span>Account</span>
          </Link>
        </div>
      </aside>

      <main className="chat-main">
        <header className="chat-header">
          {!sidebarOpen && (
            <button className="menu-btn" onClick={() => setSidebarOpen(true)}>
              <Menu size={20} />
            </button>
          )}
          <div className="header-title">
            <h2>Chat</h2>
          </div>
        </header>

        <div className="chat-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`message message-${msg.role}`}>
              <div className="message-avatar">
                {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>
              <div className="message-content">
                <div 
                  className="message-text"
                  dangerouslySetInnerHTML={{ 
                    __html: msg.content.replace(/\n/g, '<br>')
                      .replace(/`([^`]+)`/g, '<code>$1</code>')
                      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
                  }} 
                />
                {msg.attachments?.length > 0 && (
                  <div className="message-attachments">
                    {msg.attachments.map(att => (
                      <div key={att.id} className="attachment-chip">
                        <FileText size={14} />
                        <span>{att.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {loading && (
            <div className="message message-assistant">
              <div className="message-avatar">
                <Bot size={20} />
              </div>
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-area">
          {attachments.length > 0 && (
            <div className="attachments-bar">
              {attachments.map(att => (
                <div key={att.id} className="attachment-chip">
                  <FileText size={14} />
                  <span>{att.name}</span>
                  <span className="attachment-size">{formatFileSize(att.size)}</span>
                  <button onClick={() => removeAttachment(att.id)}>
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
          
          <div className="chat-input-container">
            <button 
              className="attach-btn" 
              onClick={() => fileInputRef.current?.click()}
              title="Attach file"
            >
              <Paperclip size={20} />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              onChange={handleFileSelect}
              accept=".pdf,.txt,.md,.doc,.docx"
              hidden
            />
            
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything or upload a document..."
              rows={1}
              className="chat-input"
            />
            
            <Button 
              onClick={handleSend}
              disabled={!input.trim() && attachments.length === 0}
              loading={loading}
              icon={Send}
            >
              Send
            </Button>
          </div>
          
          <p className="chat-disclaimer">
            AI responses are simulated. Backend coming soon.
          </p>
        </div>
      </main>
    </div>
  );
}