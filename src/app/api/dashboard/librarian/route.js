import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Book from '@/models/Book';
import Borrow from '@/models/Borrow';
import User from '@/models/User';

export async function GET(req) {
  try {
    await dbConnect();
    const role = req.headers.get('x-user-role');
    if (role !== 'librarian') return NextResponse.json({ message: 'Forbidden' }, { status: 403 });

    const totalBooks = await Book.countDocuments();
    const availableBooks = await Book.aggregate([{ $group: { _id: null, total: { $sum: "$availableCopies" } } }]);
    const borrowedBooks = await Borrow.countDocuments({ status: 'approved' });
    const totalUsers = await User.countDocuments({ role: 'user' });

    return NextResponse.json({
      totalBooks,
      availableBooks: availableBooks[0]?.total || 0,
      borrowedBooks,
      totalUsers
    });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}