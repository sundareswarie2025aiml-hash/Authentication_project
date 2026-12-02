const role_middleware = (allowed_roles) => {
    return (req, res, next) => {
        if (!req.user || !allowed_roles.includes(req.user.role)) {
            return res.status(403).json({ 
                message: "Forbidden: You do not have the required role" });
        }
        next();
    };  
};

module.exports = role_middleware;