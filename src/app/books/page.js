"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import AuthLayout from '@/components/AuthLayout';

export default function Books() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [role, setRole] = useState(null);
  const [myBorrows, setMyBorrows] = useState([]);
  
  // Modal state for adding/editing books
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ title: '', author: '', isbn: '', category: '', quantity: 1, coverImage: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    axios.get('/api/auth/profile').then(res => setRole(res.data.role)).catch(() => {});
    fetchBooks();
    if (role === 'user') fetchMyBorrows();
  }, [search, role]);

  const fetchBooks = async () => {
    try {
      const url = search ? `/api/books?search=${search}` : '/api/books';
      const res = await axios.get(url);
      setBooks(res.data);
    } catch (e) {
      toast.error('Failed to fetch books');
    }
  };

  const fetchMyBorrows = async () => {
    try {
      const res = await axios.get('/api/borrow/my-books');
      setMyBorrows(res.data);
    } catch (e) {}
  };

  const getBookStatus = (bookId) => {
    const borrow = myBorrows.find(b => b.book?._id === bookId || b.book === bookId);
    return borrow ? borrow.status : null;
  };

  const handleBorrow = async (bookId) => {
    try {
      await axios.post('/api/borrow/request', { bookId });
      toast.success('Borrow request submitted');
      fetchBooks();
      fetchMyBorrows();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error requesting book');
    }
  };

  const handleDelete = async (id) => {
    if(!confirm('Are you sure?')) return;
    try {
      await axios.delete(`/api/books/${id}`);
      toast.success('Book deleted');
      fetchBooks();
    } catch(error) { toast.error('Error deleting book'); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`/api/books/${editingId}`, formData);
        toast.success('Book updated');
      } else {
        await axios.post('/api/books', formData);
        toast.success('Book added');
      }
      setShowModal(false);
      fetchBooks();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error saving book');
    }
  };

  const openEditModal = (book) => {
    setFormData(book);
    setEditingId(book._id);
    setShowModal(true);
  };

  const openAddModal = () => {
    setFormData({ title: '', author: '', isbn: '', category: '', quantity: 1, coverImage: '' });
    setEditingId(null);
    setShowModal(true);
  };

  return (
    <AuthLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Library Books</h1>
        {role === 'librarian' && (
          <button onClick={openAddModal} className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition">
            Add New Book
          </button>
        )}
      </div>

      <div className="mb-6">
        <input 
          type="text" 
          placeholder="Search by title or author..." 
          className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {books.map(book => (
          <div key={book._id} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex flex-col">
            <div className="h-48 bg-gray-200 w-full object-cover">
              {/* Using a placeholder for cover image if empty */}
              <img src={book.coverImage || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=300&h=200'} alt={book.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 flex-1 flex flex-col">
              <h3 className="font-bold text-lg mb-1 truncate">{book.title}</h3>
              <p className="text-gray-600 text-sm mb-2">{book.author}</p>
              <div className="flex justify-between items-center mb-4 mt-auto">
                <span className="bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded">{book.category}</span>
                <span className="text-sm font-medium text-gray-500">{book.availableCopies} available</span>
              </div>
              <div className="flex space-x-2 mt-auto">
                {role === 'user' && (
                  <button 
                    onClick={() => !getBookStatus(book._id) && handleBorrow(book._id)} 
                    disabled={book.availableCopies < 1 || getBookStatus(book._id) === 'pending' || getBookStatus(book._id) === 'approved'}
                    className={`flex-1 py-2 rounded text-sm font-medium text-white transition ${
                      book.availableCopies < 1 && !getBookStatus(book._id) ? 'bg-gray-400 cursor-not-allowed' : 
                      getBookStatus(book._id) === 'pending' ? 'bg-yellow-500 cursor-default' :
                      getBookStatus(book._id) === 'approved' ? 'bg-green-600 cursor-default' :
                      'bg-indigo-600 hover:bg-indigo-700'
                    }`}
                  >
                    {getBookStatus(book._id) === 'pending' ? 'Pending Approval' : 
                     getBookStatus(book._id) === 'approved' ? 'Already Borrowed' :
                     book.availableCopies < 1 ? 'Out of Stock' : 'Borrow'}
                  </button>
                )}
                {role === 'librarian' && (
                  <>
                    <button onClick={() => openEditModal(book)} className="flex-1 bg-yellow-500 text-white py-2 rounded text-sm hover:bg-yellow-600 transition">Edit</button>
                    <button onClick={() => handleDelete(book._id)} className="flex-1 bg-red-500 text-white py-2 rounded text-sm hover:bg-red-600 transition">Delete</button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit Book' : 'Add Book'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input type="text" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Author</label>
                <input type="text" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" value={formData.author} onChange={e => setFormData({...formData, author: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">ISBN</label>
                <input type="text" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" value={formData.isbn} onChange={e => setFormData({...formData, isbn: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Category</label>
                <input type="text" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Quantity</label>
                <input type="number" min="1" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" value={formData.quantity} onChange={e => setFormData({...formData, quantity: parseInt(e.target.value)})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Cover Image URL</label>
                <input type="text" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" value={formData.coverImage} onChange={e => setFormData({...formData, coverImage: e.target.value})} />
              </div>
              <div className="flex space-x-3 mt-6">
                <button type="submit" className="flex-1 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">Save</button>
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 bg-gray-200 text-gray-800 py-2 rounded hover:bg-gray-300">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AuthLayout>
  );
}