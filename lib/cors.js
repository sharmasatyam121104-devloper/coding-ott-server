import cors from 'cors'


const corsOptions = {
  origin: process.env.CLIENT, // Aapka React app ka URL (Vite default)
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true, // Cookies ya Auth headers ke liye zaroori hai
};


export default corsOptions