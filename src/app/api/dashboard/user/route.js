import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Book from '@/models/Book';
import Borrow from '@/models/Borrow';

export async function GET(req) {
  try {
    await dbConnect();
    const userId = req.headers.get('x-user-id');

    const borrowedBooksCount = await Borrow.countDocuments({ user: userId, status: 'approved' });
    const availableBooksCount = await Book.countDocuments({ availableCopies: { $gt: 0 } });
    const recentlyAddedBooks = await Book.find().sort({ createdAt: -1 }).limit(5);

    return NextResponse.json({
      borrowedBooksCount,
      availableBooksCount,
      recentlyAddedBooks
    });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}