import { Router } from "express";

const router = Router();

// test route
router.post("/", (req, res) => {
  res.json({
    message: " Try-on API ishlayapti (hozircha stub)",
    status: "ok",
  });
});

export default router;
