"use client";
import { Type } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";

const Notes = ({ initialNotes }) => {
  const [notes, setNotes] = useState(initialNotes);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  // Edit ke liye 3 naye states
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const createNote = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      const data = await res.json();
      if (data.success) {
        setNotes([data?.data, ...notes]);
        toast.success("Note is created successfully");
        setTitle("");
        setContent("");
      }
    } catch (error) {
      console.error(error.message);
      toast.error("failed to create note");
    } finally {
      setLoading(false);
    }
  };

  const deleteNote = async (id) => {
    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (data.success) {
        setNotes(notes.filter((note) => note._id !== id));
        toast.success("Note Deleted Successfully");
      }
    } catch (error) {
      console.error(error.message);
      toast.error("Something went wrong");
    }
  };

  // Step 1: Edit button dabane pe ye function chalega
  const startEditing = (note) => {
    setEditingId(note._id);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  // Step 2: Cancel button dabane pe editing band
  const cancelEditing = () => {
    setEditingId(null);
    setEditTitle("");
    setEditContent("");
  };

  // Step 3: Save button dabane pe ye function chalega
  const updateNote = async (id) => {
    if (!editTitle.trim() || !editContent.trim()) {
      toast.error("Title aur Content dono required hain");
      return;
    }

    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: editTitle, content: editContent }),
      });

      const data = await res.json();

      if (data.success) {
        setNotes(notes.map((note) => (note._id === id ? data.data : note)));
        toast.success("Note Updated Successfully");
        cancelEditing();
      }
    } catch (error) {
      console.error(error.message);
      toast.error("Failed to update note");
    }
  };

  return (
    <div className=" space-y-7">
      <form
        onSubmit={createNote}
        className="bg-cyan-500 p-6 rounded-lg shadow-md"
      >
        <h2 className="text-xl text-black font-bold mb-5">
          {" "}
          create new note here
        </h2>

        <div className="space-y-4">
          <input
            type="text"
            className="w-full p-3 border border-grey-300 rounded-md "
            placeholder="Notes Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            placeholder="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={5}
            className="w-full p-3 border border-grey-300 rounded-md"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-black rounded-md text-2xl text-white font-bold px-5 py-3 cursor-pointer"
          >
            {loading ? "Creating..." : "Create Note"}
          </button>
        </div>
      </form>

      <div className="space-y-9">
        <h2 className="text-xl font-semibold">Your Notes : ({notes.length})</h2>

        {notes.length === 0 ? (
          <p className="text-xl text-black font-mono ">Not notes yet ....</p>
        ) : (
          notes.map((note) => (
            <div
              key={note._id}
              className="bg-fuchsia-400 rounded-lg shadow-md px-4 py-3"
            >
              {/* Agar ye note edit ho raha hai toh EDIT MODE dikhao */}
              {editingId === note._id ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md"
                    placeholder="Edit Title"
                  />
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    rows={4}
                    className="w-full p-3 border border-gray-300 rounded-md"
                    placeholder="Edit Content"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateNote(note._id)}
                      className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
                    >
                      Save
                    </button>
                    <button
                      onClick={cancelEditing}
                      className="bg-gray-500 text-white px-4 py-2 rounded-md cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Normal VIEW MODE */}
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xl font-extrabold">{note.title}</h3>

                    <div className="flex gap-2">
                      <button
                        onClick={() => 
                          startEditing(note)}
                        className="bg-green-500 text-black px-4 py-3 rounded-md cursor-pointer "
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteNote(note._id)}
                        className="bg-red-500  text-black  px-4 py-3 rounded-md cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <p className="text-black mb-2 ">{note.content}</p>

                  <div className="flex flex-col gap-1 text-xs text-gray-800 mt-4 border-t border-fuchsia-500 pt-2">
                    <p className="flex justify-between">
                      <span className="font-bold">Created:</span>
                      <span suppressHydrationWarning>
                        {new Date(note.createdAt).toLocaleString()}
                      </span>
                    </p>
                    <p className="flex justify-between">
                      <span className="font-bold">Updated:</span>
                      <span suppressHydrationWarning>
                        {new Date(note.updatedAt).toLocaleString()}
                      </span>
                    </p>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notes;
