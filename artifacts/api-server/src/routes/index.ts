import { Router, type IRouter } from "express";
import healthRouter from "./health";
import productsRouter from "./products";
import ordersRouter from "./orders";
import reviewsRouter from "./reviews";

const router: IRouter = Router();

// ✅ ALWAYS put specific routes FIRST
router.use("/health", healthRouter);
router.use("/products", productsRouter);
router.use("/orders", ordersRouter);
router.use("/reviews", reviewsRouter);

export default router;