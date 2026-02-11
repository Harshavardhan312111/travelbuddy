
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { OTHER_USERS } from './Matches';

const BuddyProfile: React.FC = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  
  // Find buddy from our mock data
  const buddy = OTHER_USERS.find(u => u.id === userId);

  if (!buddy) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-50 rounded-full mb-6">
          <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
        </div>
        <h1 className="text-3xl font-black text-slate-900">Traveler not found</h1>
        <p className="text-slate-500 mt-2 mb-8">This traveler might have private profile settings.</p>
        <button onClick={() => navigate(-1)} className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-black shadow-lg shadow-indigo-100">Go Back</button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 md:py-16">
      <div className="mb-10 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="flex items-center text-sm font-bold text-slate-400 hover:text-indigo-600 uppercase tracking-widest transition-colors">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
          Back
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1">
          <div className="bg-white border border-slate-200 rounded-[2.5rem] p-8 shadow-2xl shadow-slate-200/50 text-center sticky top-24">
            <div className="relative inline-block mb-8">
              <div className="h-40 w-40 rounded-[3rem] bg-indigo-50 border-8 border-white shadow-2xl overflow-hidden transform rotate-2">
                <img 
                  src={buddy.profilePic || `https://i.pravatar.cc/150?u=${buddy.id}`} 
                  alt={buddy.name} 
                  className="w-full h-full object-cover -rotate-2" 
                />
              </div>
              {buddy.verified && (
                <div className="absolute -bottom-2 -right-2 bg-blue-500 p-2.5 rounded-2xl shadow-xl border-4 border-white text-white">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                </div>
              )}
            </div>
            
            <h1 className="text-3xl font-black text-slate-900 mb-1">{buddy.name}</h1>
            <p className="text-indigo-600 font-bold text-sm mb-8 tracking-wide">Verified Traveler</p>
            
            <div className="space-y-4 mb-10">
              <div className="p-5 bg-slate-50 rounded-3xl border border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Trust Score</span>
                <span className="text-2xl font-black text-slate-900">{buddy.trustScore}%</span>
              </div>
              <div className="p-5 bg-indigo-50 rounded-3xl border border-indigo-100/50 flex items-center justify-between">
                <span className="text-[10px] text-indigo-400 font-black uppercase tracking-widest">Budget Level</span>
                <span className="text-lg font-black text-indigo-700">₹{buddy.budget.toLocaleString()}</span>
              </div>
            </div>

            <Link 
              to={`/chat/${buddy.id}`}
              className="block w-full py-5 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-[1.5rem] font-black text-lg hover:from-indigo-700 hover:to-indigo-800 shadow-2xl shadow-indigo-100 transition-all active:scale-95 transform"
            >
              Message {buddy.name.split(' ')[0]}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white border border-slate-200 rounded-[2.5rem] p-8 md:p-12 shadow-xl shadow-slate-200/50">
            <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <span className="bg-indigo-600 w-2 h-8 rounded-full"></span>
              Traveler Bio
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed font-medium">
              {buddy.bio || "This traveler hasn't shared a bio yet, but they seem eager to explore new horizons!"}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12 pt-12 border-t border-slate-100">
              <div>
                <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Interests</h3>
                <div className="flex flex-wrap gap-3">
                  {buddy.interests.map(interest => (
                    <span key={interest} className="px-4 py-2 bg-slate-50 text-slate-600 rounded-2xl text-xs font-bold border border-slate-100">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Travel Style</h3>
                <div className="flex flex-wrap gap-3">
                  {buddy.travelStyle.map(style => (
                    <span key={style} className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-2xl text-xs font-bold border border-indigo-100/50">
                      {style}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden">
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-grow">
                <h3 className="text-2xl font-black mb-3">Looking for a Match?</h3>
                <p className="text-slate-400 leading-relaxed">Connect with {buddy.name.split(' ')[0]} to discuss itineraries, splitting costs, and planning your next adventure together.</p>
              </div>
              <Link to={`/chat/${buddy.id}`} className="px-10 py-4 bg-white text-slate-900 rounded-2xl font-black hover:bg-slate-100 transition-all flex-shrink-0">
                Send Request
              </Link>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuddyProfile;
