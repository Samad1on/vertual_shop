import mongoose from "mongoose";

export async function connectDB(MY_URL) {
  try {
    mongoose.connect(MY_URL);
    console.log("connectDB");
  } catch (err) {
    console.log("db ga ulanishda nosozlik ", err);
  }
}
