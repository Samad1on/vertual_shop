import { Router } from "express";
import auth from "./routes/auth.js";
import productRouter from "./routes/products.js";
import cartRouter from "./routes/cart.js";
import orderRouter from "./routes/order.js";

const router = Router();

router.use("/auth", auth);

router.use("/products", productRouter);
router.use("/cart", cartRouter);
router.use("/orders", orderRouter);

export default router;
