import { Router } from "express";
import { sendCode, sizeUser, verifyCode } from "./controller.js";
import upload from "../middleware/multe.js";
const auth_email = Router();

auth_email.post("/send-code", sendCode);
auth_email.post("/verifiy-code", verifyCode);
auth_email.post("/size", upload, sizeUser);
// upload.single("selfi"),
export default auth_email;
