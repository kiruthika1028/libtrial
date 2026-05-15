"use client";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Navbar() {
  const router = useRouter();
  const [role, setRole] = useState(null);

  useEffect(() => {
    // A simple check could be an API call to profile
    axios.get('/api/auth/profile').then(res => setRole(res.data.role)).catch(() => {});
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post('/api/auth/logout');
      router.push('/login');
    } catch (error) {
      console.error('Logout failed', error);
      // Fallback: just redirect
      router.push('/login');
    }
  };

  return (
    <nav className="bg-indigo-600 p-4 text-white flex justify-between items-center shadow-md">
      <Link href={role === 'librarian' ? '/dashboard/librarian' : '/dashboard/user'} className="text-xl font-bold">LMS</Link>
      <div className="space-x-4 flex items-center">
        {role === 'librarian' && <Link href="/dashboard/librarian" className="hover:text-indigo-200">Dashboard</Link>}
        {role === 'user' && <Link href="/dashboard/user" className="hover:text-indigo-200">Dashboard</Link>}
        <Link href="/books" className="hover:text-indigo-200">Books</Link>
        <Link href="/profile" className="hover:text-indigo-200">Profile</Link>
        <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition">Logout</button>
      </div>
    </nav>
  );
}