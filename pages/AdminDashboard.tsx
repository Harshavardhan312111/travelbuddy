
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTrips } from '../context/TripContext';

const AdminDashboard: React.FC = () => {
  const { trips } = useTrips();
  const { user } = useAuth();

  // Mock users for admin display with Indian names
  const MOCK_USERS_LIST = [
    { id: '1', name: 'Rohan (Admin)', email: 'admin@travelbuddy.com', role: 'admin', trips: 0 },
    { id: '2', name: 'Arjun Sharma', email: 'arjun@example.com', role: 'traveler', trips: 5 },
    { id: '3', name: 'Priya Patel', email: 'priya@example.com', role: 'traveler', trips: 2 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Admin Control Center</h1>
        <p className="text-slate-500">Manage Indian platform users, trips, and reports.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <p className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-2">Total Users</p>
          <p className="text-3xl font-bold text-slate-900">4,248</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <p className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-2">Active Trips</p>
          <p className="text-3xl font-bold text-slate-900">{trips.length}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <p className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-2">Verified Buddies</p>
          <p className="text-3xl font-bold text-green-600">2,842</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <p className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-2">Reports</p>
          <p className="text-3xl font-bold text-red-600">1</p>
        </div>
      </div>

      <div className="bg-white border rounded-2xl overflow-hidden shadow-sm mb-12">
        <div className="p-6 border-b flex justify-between items-center bg-slate-50">
          <h2 className="text-xl font-bold text-slate-900">User Management</h2>
          <button className="text-indigo-600 font-bold hover:underline">Export CSV</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-sm uppercase tracking-wider border-b">
                <th className="px-6 py-4 font-semibold">Name</th>
                <th className="px-6 py-4 font-semibold">Email</th>
                <th className="px-6 py-4 font-semibold">Role</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {MOCK_USERS_LIST.map(u => (
                <tr key={u.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">{u.name}</td>
                  <td className="px-6 py-4 text-slate-600">{u.email}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${u.role === 'admin' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-700'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-1.5 text-green-600 text-sm font-medium">
                      <div className="h-2 w-2 rounded-full bg-green-600"></div>
                      Active
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-3">
                    <button className="text-slate-400 hover:text-indigo-600 font-bold text-sm">Edit</button>
                    <button className="text-slate-400 hover:text-red-600 font-bold text-sm">Suspend</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
