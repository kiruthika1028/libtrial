import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Borrow from '@/models/Borrow';
import Book from '@/models/Book';

export async function PUT(req, { params }) {
  try {
    await dbConnect();
    const role = req.headers.get('x-user-role');
    // Allow users to return books, or librarian to process return. For simplicity, allow user.
    const { id } = await params;
    const borrow = await Borrow.findById(id);
    if (!borrow || borrow.status !== 'approved') return NextResponse.json({ message: 'Invalid request' }, { status: 400 });

    const book = await Book.findById(borrow.book);
    if (book) {
      book.availableCopies += 1;
      await book.save();
    }

    borrow.status = 'returned';
    borrow.returnDate = new Date();
    await borrow.save();

    return NextResponse.json({ message: 'Book returned successfully' });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}