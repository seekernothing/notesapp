import dbConnect from "../../../../lib/db";
import Note from "../../../../models/Note";

import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    await dbConnect();
    const { title, content } = await request.json();

    const note = await Note.create({ title, content });

    return NextResponse.json({ success: true, data: note }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, data: error.message },
      { status: 400 },
    );
  }
}

export async function GET(request) {
  try {
    await dbConnect();
    const notes = await Note.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: notes }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}
