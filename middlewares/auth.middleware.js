const jwt = require("jsonwebtoken");

const auth_middleware = (req, res, next) => {
    try{
        const token = req.cookies?.token;
        if(!token){
            return res.status(401).json({ message: "Unauthorized: No token provided" });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        console.error("Authentication error:", error.message);
        return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }

};

module.exports = auth_middleware;