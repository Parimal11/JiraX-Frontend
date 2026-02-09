
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles, Command } from 'lucide-react';
import { askAI } from '../services/geminiService';
import ReactMarkDown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import ReactMarkdown from 'react-markdown';

const ConsolePage = ({ repoData }: any) => {
  const [messages, setMessages] = useState<any[]>([
    { id: 1, text: "Hello! I'm JiraX AI. How can I help you manage your repository today?", sender: 'ai' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleClearChat = () => {
  setMessages([{ id: 1, text: "Hello! Chat cleared. How can I help?", sender: 'ai' }]);
};

// 2. Command Shortcut Handler (for Summarize and Plan)
const handleCommand = async (command: string) => {
  let prompt = "";
  if (command === 'summarize') prompt = "Please summarize my current backlog and open issues.";
  if (command === 'plan') prompt = "Help me create a sprint plan based on my current issues.";
  
  // Set the input and then trigger the send logic
  setInput(prompt);
  // We use a small timeout to ensure state has updated, or just call handleSend with a parameter
  setTimeout(() => handleSend(), 10); 
};

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const context = repoData 
        ? `Working on repository: ${repoData.owner}/${repoData.repoName}. Issues count: ${repoData.issues.length}.`
        : "No repository currently loaded.";
        
      const response = await askAI(input, context);
      setMessages(prev => [...prev, { id: Date.now() + 1, text: response, sender: 'ai' }]);
    } catch (err) {
      setMessages(prev => [...prev, { id: Date.now() + 1, text: "Sorry, I encountered an error processing that.", sender: 'ai' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col gap-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            AI Console
            <span className="px-2 py-0.5 rounded text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-widest">Beta</span>
          </h1>
          <p className="text-zinc-400 mt-1">Ask anything about your issues, codebase, or sprint planning.</p>
        </div>
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-500 text-xs">
           <Command size={12} />
           <span>+ K to search commands</span>
        </div>
      </div>

      <div className="flex-1 bg-zinc-900/30 border border-zinc-800 rounded-2xl flex flex-col overflow-hidden shadow-2xl backdrop-blur-sm">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-4 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-lg ${
                  msg.sender === 'user' ? 'bg-zinc-700' : 'bg-blue-600'
                }`}>
                  {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className="prose prose-invert prose-sm max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {msg.text}
                  </ReactMarkdown>
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex gap-4 items-center">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center animate-pulse">
                  <Bot size={16} />
                </div>
                <div className="flex items-center gap-2 text-zinc-500 text-sm">
                  <Loader2 size={14} className="animate-spin" />
                  AI is thinking...
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-zinc-900/50 border-t border-zinc-800">
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Message JiraX AI..."
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-4 pl-4 pr-16 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-zinc-500"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="absolute right-2 p-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-900/20"
            >
              <Send size={18} />
            </button>
          </div>
          <div className="mt-2 flex justify-center gap-4">
            <button 
              onClick={handleClearChat}
              className="text-[10px] text-zinc-600 hover:text-zinc-400 uppercase tracking-tighter"
            >
            Clear Chat
            </button>
            <button 
              onClick={() => handleCommand('summarize')}
              className="text-[10px] text-zinc-600 hover:text-zinc-400 uppercase tracking-tighter"
            >
            Summarize Backlog
            </button>
            <button 
              onClick={() => handleCommand('plan')}
              className="text-[10px] text-zinc-600 hover:text-zinc-400 uppercase tracking-tighter"
            >
            Plan Sprint
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsolePage;
