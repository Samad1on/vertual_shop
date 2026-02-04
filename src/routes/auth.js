import { Router } from "express";
import auth_email from "../auth/index.js";
const auth = Router();

auth.use("/email", auth_email);

export default auth;
