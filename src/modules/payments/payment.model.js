import { model, Schema } from "mongoose";

const paymentSchema = new Schema({
    course: {
        type: Schema.Types.ObjectId,
        ref: "Course",
        required: true
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    ammount: {
        type: Number,
        required: true,
    },
    status: {
        type: String,
        enum: ["pending", "success", "failed"]
    },
    method: {
        type: String,
        enum: ["razorpay", "stripe", "gpay"]
    },
    orderId: {
        type: String,
        required: true,
    }, 
},{timestamps: true})

const PaymentModel = model("Payment", paymentSchema)

export default PaymentModel