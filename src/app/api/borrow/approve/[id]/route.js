import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Borrow from '@/models/Borrow';
import Book from '@/models/Book';

export async function PUT(req, { params }) {
  try {
    await dbConnect();
    const role = req.headers.get('x-user-role');
    if (role !== 'librarian') {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    const { id } = await params;
    const borrow = await Borrow.findById(id);
    
    if (!borrow || borrow.status !== 'pending') {
      return NextResponse.json({ message: 'Invalid request' }, { status: 400 });
    }

    const book = await Book.findById(borrow.book);
    if (!book || book.availableCopies < 1) {
      return NextResponse.json({ message: 'No copies available' }, { status: 400 });
    }

    book.availableCopies -= 1;
    await book.save();

    borrow.status = 'approved';
    borrow.borrowDate = new Date();
    await borrow.save();

    return NextResponse.json({ message: 'Approved successfully' });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}