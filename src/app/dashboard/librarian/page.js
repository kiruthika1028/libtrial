"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import AuthLayout from '@/components/AuthLayout';

export default function LibrarianDashboard() {
  const [stats, setStats] = useState({ totalBooks: 0, availableBooks: 0, borrowedBooks: 0, totalUsers: 0 });
  const [requests, setRequests] = useState([]);
  const [issuedBooks, setIssuedBooks] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard, requests, issued

  useEffect(() => {
    fetchStats();
    fetchRequests();
    fetchIssuedBooks();
  }, []);

  const fetchStats = async () => {
    try { const res = await axios.get('/api/dashboard/librarian'); setStats(res.data); } catch (e) {}
  };

  const fetchRequests = async () => {
    try { const res = await axios.get('/api/borrow/requests'); setRequests(res.data); } catch (e) {}
  };

  const fetchIssuedBooks = async () => {
    try { const res = await axios.get('/api/borrow/issued'); setIssuedBooks(res.data); } catch (e) {}
  };

  const handleApprove = async (id) => {
    try {
      await axios.put(`/api/borrow/approve/${id}`);
      toast.success('Request approved');
      refreshData();
    } catch (error) { toast.error(error.response?.data?.message || 'Error'); }
  };

  const handleReject = async (id) => {
    try {
      await axios.put(`/api/borrow/reject/${id}`);
      toast.success('Request rejected');
      refreshData();
    } catch (error) { toast.error(error.response?.data?.message || 'Error'); }
  };

  const refreshData = () => {
    fetchRequests();
    fetchIssuedBooks();
    fetchStats();
  };

  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Librarian Dashboard</h1>
      
      <div className="flex space-x-4 mb-6">
        <button onClick={() => setActiveTab('dashboard')} className={`px-4 py-2 rounded ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white' : 'bg-white'}`}>Overview</button>
        <button onClick={() => setActiveTab('requests')} className={`px-4 py-2 rounded ${activeTab === 'requests' ? 'bg-indigo-600 text-white' : 'bg-white'}`}>Borrow Requests</button>
        <button onClick={() => setActiveTab('issued')} className={`px-4 py-2 rounded ${activeTab === 'issued' ? 'bg-indigo-600 text-white' : 'bg-white'}`}>Issued Books</button>
      </div>

      {activeTab === 'dashboard' && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-indigo-500">
            <h3 className="text-gray-500 text-sm font-medium">Total Books</h3>
            <p className="text-3xl font-bold text-gray-800">{stats.totalBooks}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500">
            <h3 className="text-gray-500 text-sm font-medium">Available Books</h3>
            <p className="text-3xl font-bold text-gray-800">{stats.availableBooks}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-yellow-500">
            <h3 className="text-gray-500 text-sm font-medium">Borrowed Books</h3>
            <p className="text-3xl font-bold text-gray-800">{stats.borrowedBooks}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-purple-500">
            <h3 className="text-gray-500 text-sm font-medium">Total Users</h3>
            <p className="text-3xl font-bold text-gray-800">{stats.totalUsers}</p>
          </div>
        </div>
      )}

      {activeTab === 'requests' && (
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Pending Requests</h2>
          {requests.length === 0 ? <p className="text-gray-500">No pending requests.</p> : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Book</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {requests.map(req => (
                    <tr key={req._id}>
                      <td className="px-6 py-4">{req.user?.name}</td>
                      <td className="px-6 py-4">{req.book?.title}</td>
                      <td className="px-6 py-4 flex space-x-2">
                        <button onClick={() => handleApprove(req._id)} className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition">Approve</button>
                        <button onClick={() => handleReject(req._id)} className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition">Reject</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'issued' && (
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Issued Books</h2>
          {issuedBooks.length === 0 ? <p className="text-gray-500">No books currently issued.</p> : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Book</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {issuedBooks.map(req => (
                    <tr key={req._id}>
                      <td className="px-6 py-4">{req.user?.name}</td>
                      <td className="px-6 py-4">{req.book?.title}</td>
                      <td className="px-6 py-4">{new Date(req.borrowDate).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </AuthLayout>
  );
}