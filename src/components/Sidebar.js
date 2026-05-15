"use client";
import Link from 'next/link';

export default function Sidebar({ role }) {
  return (
    <div className="w-64 bg-gray-800 text-white min-h-screen p-4 flex flex-col hidden md:flex">
      <div className="text-2xl font-bold mb-8 text-center text-indigo-400">Library Menu</div>
      <div className="flex flex-col space-y-4 flex-grow">
        <Link href={role === 'librarian' ? '/dashboard/librarian' : '/dashboard/user'} className="hover:bg-gray-700 p-2 rounded transition">Dashboard</Link>
        <Link href="/books" className="hover:bg-gray-700 p-2 rounded transition">Books</Link>
        <Link href="/profile" className="hover:bg-gray-700 p-2 rounded transition">Profile</Link>
      </div>
    </div>
  );
}