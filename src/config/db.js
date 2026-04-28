import mongoose from "mongoose";

const connectDB = async()=>{
    try {
        const conn = await mongoose.connect(`mongodb://127.0.0.1:27017/coding-ott`)
        console.log(`Db Connected`);
    } 
    catch (error) {
        console.log(`Error in DB - ${error.message}`)    
    }
}

export default connectDB