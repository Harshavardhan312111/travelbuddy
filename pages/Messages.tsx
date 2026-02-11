
import React from 'react';
import { Link } from 'react-router-dom';
import { useChat } from '../context/ChatContext';
import { useAuth } from '../context/AuthContext';

const Messages: React.FC = () => {
  const { getConversationsList } = useChat();
  const { getUserById } = useAuth();
  const conversations = getConversationsList();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Your Inbox</h1>
        <p className="text-slate-500 mt-2">Manage your travel chats and finalized plans.</p>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden">
        {conversations.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {conversations.map((conv) => {
              const buddy = getUserById(conv.buddyId);
              return (
                <Link 
                  key={conv.buddyId} 
                  to={`/chat/${conv.buddyId}`}
                  className="flex items-center gap-5 p-6 hover:bg-slate-50 transition-all group"
                >
                  <div className="relative flex-shrink-0">
                    <div className="h-16 w-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-100 overflow-hidden">
                      {buddy?.profilePic ? (
                        <img src={buddy.profilePic} alt={buddy.name || 'User'} className="w-full h-full object-cover" />
                      ) : (
                        (buddy?.name && buddy.name.charAt(0)) || '?'
                      )}
                    </div>
                  </div>

                  <div className="flex-grow min-w-0">
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-black text-slate-900 group-hover:text-indigo-600 transition-colors truncate">
                        {buddy?.name || 'Unknown User'}
                      </h3>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap ml-4">
                        {new Date(conv.lastMessage.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                    <p className="text-slate-500 text-sm truncate pr-4 font-medium">
                      {conv.lastMessage.senderId !== conv.buddyId ? 'You: ' : ''}
                      {conv.lastMessage.text}
                    </p>
                  </div>

                  <div className="flex-shrink-0">
                    <svg className="w-5 h-5 text-slate-300 group-hover:text-indigo-400 transform group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="py-32 text-center flex flex-col items-center px-6">
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6 text-slate-200">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2">No messages yet</h3>
            <p className="text-slate-500 max-w-xs mb-8">Browse trips and message hosts or travel buddies to start planning.</p>
            <Link to="/trips" className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95">
              Explore Trips
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;
