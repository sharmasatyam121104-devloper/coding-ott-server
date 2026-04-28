import express from "express";
import { createPayment, getMyCourses, razorpayWebhook } from "./payment.controller.js";
import { authMiddleware } from "../../middlewares/authmiddleware.js";


const PaymentRouter = express.Router();

PaymentRouter.post("/create", authMiddleware, createPayment);

PaymentRouter.get("/my-courses", authMiddleware, getMyCourses);

PaymentRouter.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  razorpayWebhook
);

export default PaymentRouter;