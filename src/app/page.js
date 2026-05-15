import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <h1 className="text-3xl font-bold text-indigo-600 mb-6">Library Management System</h1>
        <p className="text-gray-600 mb-8">Welcome to the modern library management platform.</p>
        <div className="space-y-4">
          <Link href="/login" className="block w-full bg-indigo-600 text-white font-semibold py-2 px-4 rounded hover:bg-indigo-700 transition">
            Login
          </Link>
          <Link href="/register" className="block w-full bg-white text-indigo-600 border border-indigo-600 font-semibold py-2 px-4 rounded hover:bg-indigo-50 transition">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}