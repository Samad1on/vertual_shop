import { sendEmail } from "../utils/sendEmail.js";
import { TempAuth, User } from "../models/User.js";
import { generateToken } from "../utils/token_is.js";

export async function sendCode(req, res, next) {
  try {
    const { email, pasword } = req.body;

    const code = Math.floor(100000 + Math.random() * 900000);
    const authToken = generateToken(10);

    await TempAuth.findOneAndUpdate(
      { email },
      {
        pasword,
        code,
        authToken,
        verified: false,
      },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      },
    );
    await sendEmail(email, code);

    res.status(200).json({
      message: "Kod emailingizga yuborildi",
      token: authToken,
    });
  } catch (err) {
    next(err);
  }
}

export async function verifyCode(req, res, next) {
  try {
    const { authToken, code } = req.body;
    // console.log(authToken, code)
    const inspect_code = await TempAuth.findOne({ authToken });
    console.log(inspect_code);
    if (!inspect_code) {
      const err = new Error("code notogri topilmadi");
      err.status = 404;
      return next(err);
    }
    if (inspect_code.code !== code) {
      const err = new Error("code notogri topilmadi");
      err.status = 404;
      return next(err);
    }
    inspect_code.verified = true;
    await inspect_code.save();

    res.status(200).json({
      message:
        "royhatdan utdingiz endi razmer va ulchovlaringizni kiriting iltmos",
    });
  } catch (err) {
    next(err);
  }
}

export async function sizeUser(req, res, next) {
  try {
    const { token, yelka, belAylanasi, boyi, qolUzunligi, vazni, oyoqRazmer } =
      req.body;

    const tempUser = await TempAuth.findOne({ authToken: token });
    // console.log(tempUser);
    if (!tempUser || !tempUser.verified) {
      const error = new Error("Token notogri yoki verify qilinmagan");
      error.status = 400;
      return next(error);
    }

    const user = await User.create({
      email: tempUser.email,
      pasword: tempUser.pasword,
      phone: tempUser.phone || "",
      razmeri: {
        yelka: Number(yelka),
        belAylanasi: Number(belAylanasi),
        boyi: Number(boyi),
        qolUzunligi: Number(qolUzunligi),
        vazni: Number(vazni),
        oyoqRazmer: Number(oyoqRazmer),
      },
      selfi: req.file.buffer,
      selfi_mimetype: req.file.mimetype,
    });

    await tempUser.remove();

    res.status(200).json({
      success: true,
      message: "Razmerlar va selfi saqlandi",
      user,
    });
  } catch (err) {
    next(err);
  }
}
