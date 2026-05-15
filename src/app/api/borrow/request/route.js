import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Borrow from '@/models/Borrow';
import Book from '@/models/Book';

export async function POST(req) {
  try {
    await dbConnect();
    const userId = req.headers.get('x-user-id');
    const { bookId } = await req.json();

    const book = await Book.findById(bookId);
    if (!book || book.availableCopies < 1) {
      return NextResponse.json({ message: 'Book not available' }, { status: 400 });
    }

    const existingBorrow = await Borrow.findOne({ user: userId, book: bookId, status: { $in: ['pending', 'approved'] } });
    if (existingBorrow) {
      return NextResponse.json({ message: 'You have already requested or borrowed this book' }, { status: 400 });
    }

    const borrow = await Borrow.create({
      user: userId,
      book: bookId,
      status: 'pending'
    });

    return NextResponse.json(borrow, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}