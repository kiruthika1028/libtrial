import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Borrow from '@/models/Borrow';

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

    borrow.status = 'rejected';
    await borrow.save();

    return NextResponse.json({ message: 'Request rejected successfully' });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
