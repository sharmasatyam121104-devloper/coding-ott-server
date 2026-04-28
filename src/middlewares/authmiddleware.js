import jwt from "jsonwebtoken";


export const authMiddleware = (req, res, next) => {
    try {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: "Unauthorized - No token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    console.log(req.user);

    next();

    } 
    catch (error) {
        console.log(error.message);
        return res.status(401).json({ message: "Unauthorized - Invalid token" });
    }
};