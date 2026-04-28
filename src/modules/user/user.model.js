import mongoose, { model } from "mongoose";
import bcrypt from "bcrypt"

const userSchema = new mongoose.Schema({
    fullname: {
        type: String,
        required: true,
        lowercase: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        select: false
    }
},{timestamps: true})


userSchema.pre('save', async function(next){
    if(!this.isModified("password")) return next

    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash( this.password, salt)
    next
})


const UserModel = model("User", userSchema)

export default UserModel