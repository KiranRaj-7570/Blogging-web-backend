const jwt = require("jsonwebtoken");
const JWT_KEY = "mysecretkey";
function verifyToken(req, res, next) {
    try {
    const token = req.cookies.token ||  req.header("Authorization")?.replace("Bearer ", "");
    if (!token) {
        return res.status(401).json({ error: "Access denied. No token provided." });
    }
        const decoded = jwt.verify(token, JWT_KEY);
        req.user = decoded;
        next();
    } catch (err) {
        res.clearCookie("token");
        return res.status(400).json({ error: "Invalid token.", details: err.message });
    }
}

module.exports = verifyToken;