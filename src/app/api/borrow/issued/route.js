import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Borrow from '@/models/Borrow';

export async function GET(req) {
  try {
    await dbConnect();
    const role = req.headers.get('x-user-role');
    if (role !== 'librarian') return NextResponse.json({ message: 'Forbidden' }, { status: 403 });

    const borrows = await Borrow.find({ status: 'approved' }).populate('user', 'name email').populate('book', 'title author');
    return NextResponse.json(borrows);
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}