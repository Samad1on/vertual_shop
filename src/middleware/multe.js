import multer from "multer";

// MemoryStorage → fayl xotirada saqlanadi, disk papka shart emas
const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: (req, file, cb) => {
    // Faqat rasm fayllarini qabul qiladi
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Faqat rasm yuklashingiz mumkin"));
    }
    cb(null, true);
  },
}).single("selfi"); // bitta selfi qabul qilinadi

export default upload;
