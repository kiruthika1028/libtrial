import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Book from '@/models/Book';

export async function GET(req, { params }) {
  try {
    await dbConnect();
    const { id } = await params;
    const book = await Book.findById(id);
    if (!book) return NextResponse.json({ message: 'Book not found' }, { status: 404 });
    return NextResponse.json(book);
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  try {
    await dbConnect();
    const role = req.headers.get('x-user-role');
    if (role !== 'librarian') return NextResponse.json({ message: 'Forbidden' }, { status: 403 });

    const { id } = await params;
    const body = await req.json();
    const book = await Book.findByIdAndUpdate(id, body, { new: true });
    return NextResponse.json(book);
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    await dbConnect();
    const role = req.headers.get('x-user-role');
    if (role !== 'librarian') return NextResponse.json({ message: 'Forbidden' }, { status: 403 });

    const { id } = await params;
    await Book.findByIdAndDelete(id);
    return NextResponse.json({ message: 'Book deleted successfully' });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}