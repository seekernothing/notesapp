import mongoose from "mongoose";
let isConnected = false;

export default async function dbConnect() {
  if (isConnected) {
    console.log("db is already connected bro ");
  }
  try {
    const db = await mongoose.connect(process.env.MONGO_URI);
    isConnected = db.connections[0].readyState === 1;
    console.log("successfully connected to database");
  } catch (error) {
    console.error("failed to connect to database : ", error.message);
  }
}

