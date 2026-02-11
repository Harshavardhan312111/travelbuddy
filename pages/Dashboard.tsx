
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTrips } from '../context/TripContext';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { trips } = useTrips();
  
  const userTrips = trips.filter(t => t.creatorId === user?.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="w-full lg:w-1/3">
          <div className="bg-white rounded-2xl p-6 md:p-8 border shadow-sm mb-6">
            <div className="flex flex-col items-center md:items-start md:flex-row gap-4 mb-6">
              <div className="h-20 w-20 rounded-full bg-indigo-600 flex items-center justify-center text-white text-3xl font-bold shadow-md overflow-hidden">
                {user?.profilePic ? (
                  <img src={user.profilePic} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  user?.name.charAt(0)
                )}
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold text-slate-900">{user?.name}</h2>
                <div className="flex items-center justify-center md:justify-start gap-2 mt-1">
                  <span className="text-indigo-600 font-medium text-sm">Indian Traveler</span>
                  {user?.verified && (
                    <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  )}
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 border-t pt-6">
              <div className="text-center p-3 bg-slate-50 rounded-xl">
                <p className="text-2xl font-bold text-slate-900">{userTrips.length}</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">My Trips</p>
              </div>
              <div className="text-center p-3 bg-indigo-50 rounded-xl">
                <p className="text-2xl font-bold text-indigo-700">{user?.trustScore}</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Trust Score</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl p-6 md:p-8 text-white relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="text-lg font-bold mb-4">Complete Your Profile</h3>
              <p className="text-slate-400 text-sm mb-6">Verified Indian users receive 3x more companion requests for trips.</p>
              <Link to="/profile" className="block text-center py-3 bg-white text-slate-900 rounded-xl font-bold hover:bg-slate-100 transition-all active:scale-95">
                Update Now
              </Link>
            </div>
            <div className="absolute top-0 right-0 -translate-y-4 translate-x-4 w-24 h-24 bg-indigo-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
          </div>
        </div>

        <div className="w-full lg:w-2/3">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <h2 className="text-2xl font-bold text-slate-900">My Active Trips</h2>
            <Link to="/create-trip" className="w-full sm:w-auto text-center px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-100">
              + Post New Trip
            </Link>
          </div>

          {userTrips.length > 0 ? (
            <div className="space-y-4">
              {userTrips.map(trip => (
                <div key={trip.id} className="bg-white border rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all">
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        {trip.destination}
                      </h3>
                      <p className="text-slate-500 text-sm mt-1 flex items-center">
                        <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
                      </p>
                      <p className="text-indigo-600 font-bold text-sm mt-1">Budget: ₹{trip.budget.toLocaleString()}</p>
                    </div>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest self-start">
                      {trip.status}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-3 mt-6">
                    <Link 
                      to={`/matches/${trip.id}`} 
                      className="w-full sm:flex-1 text-center px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition"
                    >
                      Find Buddies
                    </Link>
                    <button className="w-full sm:flex-1 text-center px-4 py-2.5 border border-slate-200 text-slate-600 rounded-xl text-sm font-bold hover:bg-slate-50 transition">
                      Edit Trip
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 md:py-24 bg-white rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center px-6">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6 text-slate-400">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">No active trips yet</h3>
              <p className="text-slate-500 mb-8 max-w-sm">Create your first travel request in India to start matching with buddies.</p>
              <Link to="/create-trip" className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95">
                Create First Trip
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
