"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import AuthLayout from '@/components/AuthLayout';
import Link from 'next/link';

export default function UserDashboard() {
  const [stats, setStats] = useState({ borrowedBooksCount: 0, availableBooksCount: 0, recentlyAddedBooks: [] });
  const [myBooks, setMyBooks] = useState([]);

  useEffect(() => {
    fetchStats();
    fetchMyBooks();
  }, []);

  const fetchStats = async () => {
    try { const res = await axios.get('/api/dashboard/user'); setStats(res.data); } catch (e) {}
  };

  const fetchMyBooks = async () => {
    try { const res = await axios.get('/api/borrow/my-books'); setMyBooks(res.data); } catch (e) {}
  };

  const handleReturn = async (id) => {
    try {
      await axios.put(`/api/borrow/return/${id}`);
      toast.success('Book returned successfully');
      fetchMyBooks();
      fetchStats();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error returning book');
    }
  };

  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold mb-8 text-gray-800">User Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-indigo-500 flex items-center justify-between">
          <div>
            <h3 className="text-gray-500 text-sm font-medium">My Borrowed Books</h3>
            <p className="text-3xl font-bold text-gray-800">{stats.borrowedBooksCount}</p>
          </div>
          <Link href="#my-books" className="text-indigo-600 hover:underline">View All</Link>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500 flex items-center justify-between">
          <div>
            <h3 className="text-gray-500 text-sm font-medium">Available in Library</h3>
            <p className="text-3xl font-bold text-gray-800">{stats.availableBooksCount}</p>
          </div>
          <Link href="/books" className="text-indigo-600 hover:underline">Browse</Link>
        </div>
      </div>

      <div className="mb-8" id="my-books">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">My Books</h2>
        <div className="bg-white rounded-lg shadow-sm p-6">
          {myBooks.length === 0 ? <p className="text-gray-500">You haven't borrowed any books.</p> : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Book</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {myBooks.map(borrow => (
                    <tr key={borrow._id}>
                      <td className="px-6 py-4">{borrow.book?.title}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          borrow.status === 'approved' ? 'bg-green-100 text-green-800' : 
                          borrow.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                          borrow.status === 'rejected' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {borrow.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {borrow.status === 'approved' && (
                          <button onClick={() => handleReturn(borrow._id)} className="text-indigo-600 hover:text-indigo-900 font-medium">Return</button>
                        )}
                        {borrow.status === 'returned' && (
                          <span className="text-gray-400 text-sm">Returned</span>
                        )}
                        {borrow.status === 'pending' && (
                          <span className="text-gray-400 text-sm">Waiting Approval</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      
      <div>
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Recently Added Books</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.recentlyAddedBooks.map(book => (
            <div key={book._id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <h3 className="font-semibold text-lg">{book.title}</h3>
              <p className="text-gray-600 text-sm">{book.author}</p>
              <span className="mt-2 inline-block bg-indigo-50 text-indigo-700 px-2 py-1 rounded text-xs">{book.category}</span>
            </div>
          ))}
        </div>
      </div>
    </AuthLayout>
  );
}