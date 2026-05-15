import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/db';
import User from '@/models/User';

import { validateRegister } from '@/validations/auth';

export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();
    const { name, email, password, role } = body;

    const { errors, isValid } = validateRegister(body);
    if (!isValid) {
      return NextResponse.json({ message: Object.values(errors)[0] }, { status: 400 });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ message: 'User already exists' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || 'user',
    });

    return NextResponse.json({ message: 'User registered successfully' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}