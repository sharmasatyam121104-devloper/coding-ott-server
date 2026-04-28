import UserModel from "./user.model.js"
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'

export const login = async(req, res)=>{
    try {
        const {email, password} = req.body

        if (!email || !password ) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const user = await UserModel.findOne({email}).select("+password")
        if(!user){
            return res.status(404).json({message: "User not found, Please register first"})
        }

        const savedPassword = user.password
        
        const isPasswordMatch = await bcrypt.compare(password, savedPassword)

        if(!isPasswordMatch){
            return res.status(403).json({message: "Invalid credentials."})
        }

        const token = jwt.sign(
            {id: user._id},
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        )

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.json({message: "User Login Sucessfully"})

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}


export const signup = async(req, res)=>{
    try {
        const {email, password, fullname} = req.body

        if (!email || !password || !fullname) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const isUserExists = await UserModel.countDocuments({email})

        if(isUserExists > 0 ){
            return res.status(409).json({ message: "User already exists" });
        }

        const payLoad = {
            fullname,
            email,
            password
        }

        const user = await UserModel.create(payLoad)

        res.status(201).json({ user: {
            id: user._id,
            email: user.email,
            fullname: user.fullname
            }, 
            message: "User Signup Sucessfully."
        })
    } 
    catch (error) {
        res.status(500).json({ message: error.message })
    }
}


export const me = async(req, res)=>{
    try {
        const userId = req.user?.id;
        const user = await UserModel.findById(userId).select("-password");
        res.status(200).json(user);
    } 
    catch (error) {
        res.status(500).json({ message: error.message || "Server error" });
    }
}

