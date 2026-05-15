"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function AuthLayout({ children }) {
  const [role, setRole] = useState(null);

  useEffect(() => {
    axios.get('/api/auth/profile').then(res => setRole(res.data.role)).catch(() => {});
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar role={role} />
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}