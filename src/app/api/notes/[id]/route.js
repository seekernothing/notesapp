import dbConnect from "../../../../../lib/db";
import Note from "../../../../../models/Note";
import { NextResponse } from "next/server";

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await dbConnect();
    const notes = await Note.findByIdAndDelete(id);

    if (!notes) {
      return NextResponse.json(
        { success: false, data: "Note not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, data: notes }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, data: error.message },
      { status: 400 },
    );
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const { title, content } = await request.json();
    await dbConnect();

    const note = await Note.findByIdAndUpdate(
      id,
      { title, content },
      { new: true, runValidators: true },
    );

    if (!note) {
      return NextResponse.json(
        { success: false, data: "Note not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, data: note }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, data: error.message },
      { status: 400 },
    );
  }
}
