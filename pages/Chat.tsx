
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';

const Chat: React.FC = () => {
  const { buddyId } = useParams();
  const { user, getUserById } = useAuth();
  const { sendMessage, getConversation, messages: allMessages } = useChat();
  const navigate = useNavigate();
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const buddy = getUserById(buddyId || '');
  const messages = getConversation(buddyId || '');

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !buddyId) return;

    sendMessage(buddyId, inputText);
    setInputText('');
  };

  return (
    <div className="max-w-4xl mx-auto px-0 sm:px-4 py-0 sm:py-8 h-[calc(100dvh-4rem)] sm:h-[calc(100vh-6rem)] flex flex-col bg-slate-50">
      <div className="bg-white border-b sm:border sm:rounded-t-[2rem] p-5 flex items-center justify-between shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <div className="h-12 w-12 rounded-2xl bg-indigo-600 flex items-center justify-center font-black text-white overflow-hidden shadow-lg shadow-indigo-100">
            {buddy?.profilePic ? (
              <img src={buddy.profilePic} alt={buddy.name} className="w-full h-full object-cover" />
            ) : (
              buddy?.name.charAt(0)
            )}
          </div>
          <div>
            <h2 className="font-black text-slate-900 leading-none mb-1">{buddy?.name || 'Travel Buddy'}</h2>
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Active Now</span>
            </div>
          </div>
        </div>
        <button className="p-2 text-slate-300 hover:text-indigo-600 transition-colors">
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </button>
      </div>

      <div className="flex-grow bg-white sm:border-x overflow-y-auto p-6 space-y-6">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-40 grayscale scale-95 transition-all">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
              <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
            </div>
            <p className="text-slate-500 font-bold">Start the conversation with {buddy?.name.split(' ')[0]}</p>
            <p className="text-xs text-slate-400 mt-1">Ask about their trip plan or travel style!</p>
          </div>
        ) : (
          messages.map((m) => {
            const isMe = m.senderId === user?.id;
            return (
              <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2`}>
                <div className={`max-w-[85%] sm:max-w-[70%] px-5 py-3 rounded-[1.5rem] shadow-sm text-sm md:text-base ${isMe ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-slate-100 text-slate-900 rounded-bl-none'}`}>
                  <p className="leading-relaxed font-medium">{m.text}</p>
                  <p className={`text-[10px] mt-1 text-right font-black uppercase opacity-60 tracking-wider`}>
                    {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={chatEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="bg-white border-t sm:border p-4 sm:rounded-b-[2rem] shadow-2xl flex gap-3 sticky bottom-0">
        <input 
          type="text" 
          placeholder={`Message ${buddy?.name.split(' ')[0]}...`}
          className="flex-grow px-6 py-4 bg-slate-50 border border-slate-200 rounded-[1.5rem] outline-none focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-sm font-medium"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button 
          type="submit"
          disabled={!inputText.trim()}
          className="bg-indigo-600 disabled:opacity-50 text-white w-14 h-14 rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-90 flex items-center justify-center flex-shrink-0"
        >
          <svg className="w-6 h-6 transform translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
        </button>
      </form>
    </div>
  );
};

export default Chat;
