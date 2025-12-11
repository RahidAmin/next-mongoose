
// app/api/users/route.ts
import { NextResponse } from 'next/server';

import User from '../../../models/User';
import connect from '@/lib/mongoose';

// Handle GET request
export async function GET() {
    try {
        await connect(); // Connect to MongoDB
        const users = await User.find(); // Fetch users
        return NextResponse.json({ users });
    } catch (error) {
        return NextResponse.json({ error: 'Error fetching users' }, { status: 500 });
    }
}

// Handle POST request
export async function POST(req: Request) {
    const { name, email } = await req.json();

    try {
        await connect(); // Connect to MongoDB
        const newUser = new User({ name, email });
        await newUser.save(); // Save the new user
        return NextResponse.json({ message: 'User added successfully!' }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Error adding user' }, { status: 500 });
    }
}
