import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Book from '@/models/Book';

export async function GET(req) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search');
    
    let query = {};
    if (search) {
      query = {
        $or: [
          { title: { $regex: search, $options: 'i' } },
          { author: { $regex: search, $options: 'i' } }
        ]
      };
    }

    const books = await Book.find(query).sort({ createdAt: -1 });
    return NextResponse.json(books);
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

import { validateBook } from '@/validations/book';

export async function POST(req) {
  try {
    await dbConnect();
    const role = req.headers.get('x-user-role');
    if (role !== 'librarian') {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    const body = await req.json();
    const { errors, isValid } = validateBook(body);
    if (!isValid) {
      return NextResponse.json({ message: Object.values(errors)[0] }, { status: 400 });
    }

    const book = await Book.create({ ...body, availableCopies: body.quantity });
    return NextResponse.json(book, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}