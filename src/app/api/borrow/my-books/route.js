import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Borrow from '@/models/Borrow';

export async function GET(req) {
  try {
    await dbConnect();
    const userId = req.headers.get('x-user-id');
    const borrows = await Borrow.find({ user: userId }).populate('book', 'title author coverImage');
    return NextResponse.json(borrows);
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}