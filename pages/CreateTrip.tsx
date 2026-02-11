
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTrips } from '../context/TripContext';
import { ItineraryItem, BudgetBreakdown } from '../types';

const CreateTrip: React.FC = () => {
  const { user } = useAuth();
  const { addTrip } = useTrips();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    destination: '',
    startDate: '',
    endDate: '',
    description: '',
    style: ''
  });

  const [budgetBreakdown, setBudgetBreakdown] = useState<BudgetBreakdown>({
    transport: 0,
    accommodation: 0,
    food: 0,
    activities: 0,
    misc: 0
  });

  const [itinerary, setItinerary] = useState<ItineraryItem[]>([
    { day: 1, location: '', activities: '' }
  ]);

  const totalBudget = Object.values(budgetBreakdown).reduce((a, b) => a + b, 0);

  const addDay = () => {
    setItinerary([...itinerary, { day: itinerary.length + 1, location: '', activities: '' }]);
  };

  const removeDay = (index: number) => {
    const newList = itinerary.filter((_, i) => i !== index).map((item, i) => ({ ...item, day: i + 1 }));
    setItinerary(newList);
  };

  const updateItinerary = (index: number, field: keyof ItineraryItem, value: any) => {
    const newList = [...itinerary];
    newList[index] = { ...newList[index], [field]: value };
    setItinerary(newList);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    addTrip({
      creatorId: user.id,
      destination: formData.destination,
      startDate: formData.startDate,
      endDate: formData.endDate,
      budget: totalBudget,
      budgetBreakdown,
      itinerary,
      description: formData.description,
      style: formData.style.split(',').map(s => s.trim()).filter(s => s)
    });

    navigate('/dashboard');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">Post Your Adventure</h1>
        <p className="text-slate-500 text-lg">Detailed plans attract 4x more compatible travel buddies.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-2xl shadow-slate-200/50 space-y-8">
          <h2 className="text-2xl font-black text-slate-900 border-b pb-4">Basic Info</h2>
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Destination
            </label>
            <input 
              type="text" 
              required
              placeholder="Where in India are you heading?"
              className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 text-slate-900 font-medium"
              value={formData.destination}
              onChange={(e) => setFormData({...formData, destination: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Departure</label>
              <input 
                type="date" required
                className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white text-slate-900 font-medium"
                value={formData.startDate}
                onChange={(e) => setFormData({...formData, startDate: e.target.value})}
              />
            </div>
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Return</label>
              <input 
                type="date" required
                className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white text-slate-900 font-medium"
                value={formData.endDate}
                onChange={(e) => setFormData({...formData, endDate: e.target.value})}
              />
            </div>
          </div>
        </div>

        {/* Budget Breakdown */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-2xl shadow-slate-200/50 space-y-8">
          <div className="flex justify-between items-center border-b pb-4">
            <h2 className="text-2xl font-black text-slate-900">Budget Breakdown</h2>
            <div className="text-indigo-600 font-black text-xl">Total: ₹{totalBudget.toLocaleString()}</div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {(Object.keys(budgetBreakdown) as Array<keyof BudgetBreakdown>).map((key) => (
              <div key={key} className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{key}</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                  <input 
                    type="number"
                    className="w-full pl-8 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-slate-900 font-bold"
                    value={budgetBreakdown[key]}
                    onChange={(e) => setBudgetBreakdown({...budgetBreakdown, [key]: Number(e.target.value)})}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Itinerary Planning */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-2xl shadow-slate-200/50 space-y-8">
          <h2 className="text-2xl font-black text-slate-900 border-b pb-4">Trip Itinerary</h2>
          <div className="space-y-6">
            {itinerary.map((item, index) => (
              <div key={index} className="p-6 bg-slate-50 rounded-2xl border border-slate-200 relative group">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-indigo-600 text-white px-3 py-1 rounded-lg font-black text-xs">Day {item.day}</span>
                  {itinerary.length > 1 && (
                    <button 
                      type="button"
                      onClick={() => removeDay(index)}
                      className="text-red-400 hover:text-red-600 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input 
                    type="text"
                    placeholder="Location"
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-indigo-500 outline-none text-slate-900 font-bold"
                    value={item.location}
                    onChange={(e) => updateItinerary(index, 'location', e.target.value)}
                  />
                  <input 
                    type="text"
                    placeholder="Key activities..."
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-indigo-500 outline-none text-slate-900"
                    value={item.activities}
                    onChange={(e) => updateItinerary(index, 'activities', e.target.value)}
                  />
                </div>
              </div>
            ))}
            <button 
              type="button"
              onClick={addDay}
              className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-bold hover:bg-slate-50 hover:border-indigo-300 hover:text-indigo-500 transition-all flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
              Add Another Day
            </button>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-2xl shadow-slate-200/50 space-y-6">
          <h2 className="text-2xl font-black text-slate-900 border-b pb-4">Final Description</h2>
          <textarea 
            required
            placeholder="Tell us about the vibe of the trip..."
            className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all h-32 resize-none placeholder:text-slate-400 text-slate-900 leading-relaxed font-medium"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
          />
          <input 
            type="text" 
            placeholder="Style (e.g. Luxury, Adventure, Spiritual) separated by commas"
            className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-slate-900 font-medium"
            value={formData.style}
            onChange={(e) => setFormData({...formData, style: e.target.value})}
          />
        </div>

        <button 
          type="submit"
          className="w-full py-6 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-3xl font-black text-xl hover:from-indigo-700 hover:to-indigo-800 shadow-2xl shadow-indigo-200 transition-all active:scale-[0.98] transform flex items-center justify-center gap-3"
        >
          Publish Trip Plan
        </button>
      </form>
    </div>
  );
};

export default CreateTrip;
