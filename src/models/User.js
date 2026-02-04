import mongoose from "mongoose";

const AuthSchema = new mongoose.Schema({
  email: { type: String, required: true },
  pasword: { type: String, required: true },
  phone: { type: String, required: true },
  razmeri: {
    selfi: { type: Number, required: true },
    yelka: { type: Number, required: true },
    belAylanasi: { type: Number, required: true },
    boyi: { type: Number, required: true },
    qolUzunligi: { type: Number, required: true },
    vazni: { type: Number, required: true },
    oyoqRazmer: { type: String, required: true },
  },
  selfi: { type: Number, required: true },
});

const TempAuthSchema = new mongoose.Schema({
  email: { type: String, required: true },
  pasword: { type: String, required: true },
  code: { type: Number, required: true },
  authToken: { type: String, required: true },
  verified: { type: Boolean, default: false },
});

export const User = mongoose.model("User", AuthSchema);
export const TempAuth = mongoose.model("TempAuth", TempAuthSchema);

// 1 1
