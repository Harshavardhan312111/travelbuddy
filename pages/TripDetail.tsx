
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTrips } from '../context/TripContext';
import { useAuth } from '../context/AuthContext';
import { BudgetBreakdown } from '../types';

const TripDetail: React.FC = () => {
  const { id } = useParams();
  const { getTripById } = useTrips();
  const { user, isAuthenticated, getUserById } = useAuth();
  
  const trip = getTripById(id || '');
  const host = trip ? getUserById(trip.creatorId) : null;

  if (!trip) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Trip not found</h1>
        <Link to="/trips" className="text-indigo-600 hover:underline mt-4 block">Back to all trips</Link>
      </div>
    );
  }

  const isCreator = user?.id === trip.creatorId;

  const budgetColors: Record<keyof BudgetBreakdown, string> = {
    transport: 'bg-blue-500',
    accommodation: 'bg-indigo-500',
    food: 'bg-orange-500',
    activities: 'bg-emerald-500',
    misc: 'bg-slate-400'
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-slate-100">
        <div className="relative h-[32rem]">
          <img 
            src={`https://picsum.photos/1200/800?random=${trip.id}`} 
            alt={trip.destination} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8 md:p-16">
            <div className="max-w-3xl">
              <div className="flex gap-2 mb-6">
                {trip.style.map(s => (
                  <span key={s} className="px-4 py-1.5 bg-white/20 backdrop-blur-md text-white rounded-full text-xs font-black uppercase tracking-widest border border-white/10">
                    {s}
                  </span>
                ))}
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tight leading-none">{trip.destination}</h1>
              <p className="text-slate-200 text-xl flex items-center gap-3 font-medium">
                <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                {new Date(trip.startDate).toLocaleDateString(undefined, { month: 'long', day: 'numeric' })} — {new Date(trip.endDate).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 p-8 md:p-16 bg-white">
          <div className="lg:col-span-2 space-y-16">
            {/* Description */}
            <section>
              <h2 className="text-3xl font-black text-slate-900 mb-6 flex items-center gap-4">
                <span className="h-8 w-2 bg-indigo-600 rounded-full"></span>
                The Adventure
              </h2>
              <p className="text-slate-600 text-xl leading-relaxed whitespace-pre-wrap font-medium">
                {trip.description}
              </p>
            </section>

            {/* Itinerary Timeline */}
            {trip.itinerary && trip.itinerary.length > 0 && (
              <section>
                <h2 className="text-3xl font-black text-slate-900 mb-8 flex items-center gap-4">
                  <span className="h-8 w-2 bg-indigo-600 rounded-full"></span>
                  Itinerary Plan
                </h2>
                <div className="relative border-l-4 border-slate-100 ml-4 space-y-10 pl-10">
                  {trip.itinerary.map((item, idx) => (
                    <div key={idx} className="relative">
                      <div className="absolute -left-[54px] top-1 h-8 w-8 bg-white border-4 border-indigo-600 rounded-full z-10"></div>
                      <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 hover:border-indigo-200 transition-all group">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-black text-indigo-600 uppercase tracking-widest">Day {item.day}</span>
                          <span className="text-slate-900 font-black text-lg group-hover:text-indigo-600 transition-colors">{item.location}</span>
                        </div>
                        <p className="text-slate-500 leading-relaxed">{item.activities}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <div className="space-y-8">
            {/* Budget Breakdown Card */}
            <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-2">Estimated Budget</p>
                <h3 className="text-4xl font-black mb-10">₹{trip.budget.toLocaleString()}</h3>
                
                {trip.budgetBreakdown && (
                  <div className="space-y-6">
                    {(Object.keys(trip.budgetBreakdown) as Array<keyof BudgetBreakdown>).map(key => {
                      const amount = trip.budgetBreakdown![key];
                      const percentage = (amount / trip.budget) * 100;
                      return (
                        <div key={key} className="space-y-2">
                          <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                            <span className="text-slate-400">{key}</span>
                            <span>₹{amount.toLocaleString()}</span>
                          </div>
                          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${budgetColors[key]} transition-all duration-1000`} 
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-indigo-600/20 rounded-full blur-3xl"></div>
            </div>

            {/* Action Card */}
            <div className="bg-indigo-50 border border-indigo-100 rounded-[2.5rem] p-10 space-y-6">
              <h3 className="text-2xl font-black text-slate-900">Ready to join?</h3>
              <p className="text-indigo-700/70 font-medium">Connect with {host?.name?.split(' ')[0] || 'the host'} to discuss details and secure your spot.</p>
              
              <div className="space-y-4 pt-4">
                {isAuthenticated ? (
                  isCreator ? (
                    <Link 
                      to={`/matches/${trip.id}`} 
                      className="block w-full text-center py-5 bg-indigo-600 text-white rounded-2xl font-black text-lg hover:bg-indigo-700 transition shadow-xl shadow-indigo-200"
                    >
                      View Potential Buddies
                    </Link>
                  ) : (
                    <Link 
                      to={`/chat/${trip.creatorId}`} 
                      className="block w-full text-center py-5 bg-indigo-600 text-white rounded-2xl font-black text-lg hover:bg-indigo-700 transition shadow-xl shadow-indigo-200"
                    >
                      Message the Host
                    </Link>
                  )
                ) : (
                  <Link 
                    to="/login" 
                    className="block w-full text-center py-5 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-slate-800 transition"
                  >
                    Login to Participate
                  </Link>
                )}
                <button className="block w-full text-center py-4 border-2 border-slate-200 text-slate-500 rounded-2xl font-black hover:bg-white transition">
                  Save Trip Idea
                </button>
              </div>
            </div>

            {/* Host Card */}
            <div className="bg-white border border-slate-200 rounded-[2.5rem] p-8">
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Adventure Host</h3>
              <Link to={`/profile/${trip.creatorId}`} className="flex items-center gap-6 group">
                <div className="h-16 w-16 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-700 font-black text-2xl border border-indigo-200 shadow-inner group-hover:scale-105 transition-transform overflow-hidden">
                  {host?.profilePic ? (
                    <img src={host.profilePic} alt={host.name} className="w-full h-full object-cover" />
                  ) : (
                    host?.name?.charAt(0) || 'H'
                  )}
                </div>
                <div>
                  <p className="text-lg font-black text-slate-900 group-hover:text-indigo-600 transition-colors">{host?.name || 'Verified User'}</p>
                  <p className="text-sm font-bold text-indigo-500">Trust Score: {host?.trustScore || 0}/100</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripDetail;
