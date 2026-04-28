import dotenv from "dotenv";
dotenv.config();


import connectDB from "./src/config/db.js";
connectDB();


import express from 'express'
const app = express()


import cookieParser from 'cookie-parser'
import corsOptions from "./lib/cors.js";
import cors from 'cors'
import morgan from "morgan";

app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.use(cookieParser());
app.use(cors(corsOptions));
app.use(morgan("dev"));
app.use((req, res, next) => {
  console.log("GLOBAL HIT:", req.method, req.url);
  next();
});


import UserRouter from "./src/modules/user/user.router.js";
import CourseRouter from "./src/modules/course/course.router.js";
import PaymentRouter from "./src/modules/payments/payment.router.js";

app.use("/user", UserRouter)
app.use("/course", CourseRouter)
app.use("/payment", PaymentRouter)


const PORT = process.env.PORT || 3000;

app.listen(PORT, ()=>{
  console.log('Server is  running-',`http://localhost:${PORT}`);
})