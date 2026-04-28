import Razorpay from "razorpay";
import crypto from "crypto";
import PaymentModel from "./payment.model.js";
import fs from "fs";

import dotenv from "dotenv";
dotenv.config();

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export const createPayment = async (req, res) => {
    try {
        const { ammount, courseId } = req.body;

        const order = await razorpay.orders.create({
            amount: ammount * 100,
            currency: "INR",
        });

        const pendingpayment = await PaymentModel.create({
            course: courseId,
            user: req.user.id,
            ammount,
            orderId: order.id,
            status: "pending",
            method: "razorpay"
        });

        res.json({
            orderId: order.id,
            key: process.env.RAZORPAY_KEY_ID,
        });

    } 
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};



export const razorpayWebhook = async (req, res) => {
    try {
        console.log("WEBHOOK HIT");

        const signature = req.headers['x-razorpay-signature'];

        if (!signature) {
            return res.status(400).json({ message: "signature not found" });
        }

        const payload = JSON.stringify(req.body);

        const generatedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(payload)
            .digest("hex");

        if (signature !== generatedSignature) {
            return res.status(400).json({ message: "Invalid signature" });
        }

        const body = JSON.parse(payload);
        const payment = body.payload?.payment?.entity;

        if (!payment) {
            return res.json({ message: "No payment data" });
        }

        if (body.event === "payment.captured" || body.event === "payment.authorized") {
            await PaymentModel.findOneAndUpdate(
                { orderId: payment.order_id },
                {
                    status: "success",
                    method: payment.method || "razorpay",
                },
                { new: true }
            );
        }

        if (body.event === "payment.failed") {
            await PaymentModel.findOneAndUpdate(
                { orderId: payment.order_id },
                { status: "failed" }
            );
        }

        console.log("EVENT:", body.event);

        return res.json({ message: "Webhook processed" });

    } catch (err) {
        console.log("ERROR:", err);
        return res.status(500).json({ message: err.message });
    }
};


export const getMyCourses = async (req, res) => {
  try {
    const userId = req.user?.id;

    console.log("USER FROM TOKEN:", req.user);

    if (!userId) {
      return res.status(401).json({ message: "User not found in token" });
    }

    const payments = await PaymentModel.find({
      user: userId,
      status: "success",
    })
    .populate("course")
    .populate("user", "fullname email")
    .sort({createdAt: -1})

    const courses = payments.map((p) => p.course);

    return res.json({
      success: true,
      courses,
      payments,
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};