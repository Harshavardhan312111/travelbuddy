
import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTrips } from '../context/TripContext';
import { useAuth } from '../context/AuthContext';
import { calculateMatchScore } from '../utils/matching';
import { User, UserRole } from '../types';

// Mock other users with realistic Indian profile pictures
export const OTHER_USERS: User[] = [
  {
    id: 'user-a',
    name: 'Aman Verma',
    email: 'aman@example.com',
    role: UserRole.TRAVELER,
    profilePic: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=300&h=300&auto=format&fit=crop',
    interests: ['Adventure', 'Hiking', 'Photography', 'Camping'],
    budget: 35001,
    travelStyle: ['Backpacking', 'Adventure'],
    trustScore: 88,
    verified: true,
    bio: "Avid trekker from Dehradun. I love capturing the Himalayas through my lens and exploring hidden cafes."
  },
  {
    id: 'user-b',
    name: 'Deepika Rao',
    email: 'deepika@example.com',
    role: UserRole.TRAVELER,
    profilePic: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&h=300&auto=format&fit=crop',
    interests: ['Food', 'Culture', 'Museums', 'Art'],
    budget: 75001,
    travelStyle: ['Luxury', 'Culture'],
    trustScore: 95,
    verified: true,
    bio: "Cultural enthusiast based in Pune. I believe the best way to know a city is through its local street food and art galleries."
  },
  {
    id: 'user-c',
    name: 'Vikram Singh',
    email: 'vikram@example.com',
    role: UserRole.TRAVELER,
    profilePic: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&h=300&auto=format&fit=crop',
    interests: ['Surfing', 'Beaches', 'Nightlife', 'Hiking'],
    budget: 40000,
    travelStyle: ['Adventure', 'Social'],
    trustScore: 82,
    verified: false,
    bio: "Goa is my second home. Looking for someone to join me on an epic road trip through the coastal roads of Karnataka."
  },
  {
    id: 'user-d',
    name: 'Kavita Iyer',
    email: 'kavita@example.com',
    role: UserRole.TRAVELER,
    profilePic: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=300&h=300&auto=format&fit=crop',
    interests: ['History', 'Architecture', 'Cooking', 'Art'],
    budget: 90000,
    travelStyle: ['Relaxation', 'Culture'],
    trustScore: 91,
    verified: true,
    bio: "History buff currently living in Hampi. I'm on a mission to document every UNESCO site in India."
  }
];

const Matches: React.FC = () => {
  const { tripId } = useParams();
  const { getTripById } = useTrips();
  const { user } = useAuth();
  const trip = getTripById(tripId || '');

  const matches = useMemo(() => {
    if (!user || !trip) return [];
    return OTHER_USERS.map(other => ({
      buddy: other,
      score: calculateMatchScore(user, other)
    })).sort((a, b) => b.score - a.score);
  }, [user, trip]);

  if (!trip) return <div className="p-12 text-center">Trip not found.</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Buddy Matches</h1>
          <p className="text-slate-500 mt-1">Found for your trip to <span className="text-indigo-600 font-bold">{trip.destination}</span></p>
        </div>
        <Link to="/dashboard" className="inline-flex items-center text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-widest">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
          Back to Dashboard
        </Link>
      </div>

      <div className="space-y-6">
        {matches.map(({ buddy, score }) => (
          <div key={buddy.id} className="group bg-white border border-slate-200 rounded-[2rem] p-6 shadow-xl shadow-slate-200/40 flex flex-col md:flex-row items-center gap-8 transition-all hover:border-indigo-200">
            <div className="relative flex-shrink-0">
              <div className="h-32 w-32 rounded-[2.5rem] bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-2xl border-4 border-white shadow-2xl overflow-hidden transform transition-transform group-hover:rotate-3">
                <img 
                  src={buddy.profilePic || `https://i.pravatar.cc/150?u=${buddy.id}`} 
                  alt={buddy.name} 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className={`absolute -bottom-2 -right-2 h-10 w-10 rounded-2xl flex items-center justify-center text-white border-4 border-white text-sm font-black shadow-lg ${score > 80 ? 'bg-green-500' : score > 60 ? 'bg-indigo-500' : 'bg-slate-400'}`}>
                {score}%
              </div>
            </div>

            <div className="flex-grow text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                <h2 className="text-2xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors">{buddy.name}</h2>
                {buddy.verified && (
                  <div className="bg-blue-50 p-1 rounded-lg">
                    <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  </div>
                )}
              </div>
              
              <p className="text-slate-500 text-sm mb-4 line-clamp-1">{buddy.bio}</p>

              <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-6">
                {buddy.interests.slice(0, 3).map(interest => (
                  <span key={interest} className="px-3 py-1 bg-slate-50 text-slate-500 rounded-xl text-[10px] font-black uppercase tracking-widest border border-slate-100">
                    {interest}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center justify-center md:justify-start gap-6">
                <div>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Trust Score</p>
                  <p className="text-lg font-black text-slate-900">{buddy.trustScore}%</p>
                </div>
                <div className="w-px h-8 bg-slate-100"></div>
                <div>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Budget</p>
                  <p className="text-lg font-black text-slate-900">₹{buddy.budget.toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 w-full md:w-48">
              <Link 
                to={`/chat/${buddy.id}`}
                className="w-full py-3.5 bg-indigo-600 text-white rounded-2xl text-center font-black text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 active:scale-95"
              >
                Connect Now
              </Link>
              <Link 
                to={`/profile/${buddy.id}`}
                className="w-full py-3.5 bg-slate-50 text-slate-600 border border-slate-200 rounded-2xl text-center font-black text-sm hover:bg-white transition-all active:scale-95"
              >
                View Profile
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Matches;
