import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  soni: { type: Number, required: true },
  engKatta: { type: Number, required: true },
  engKIchik: { type: String, required: true },
});

export const Product = mongoose.model("Product", ProductSchema);
