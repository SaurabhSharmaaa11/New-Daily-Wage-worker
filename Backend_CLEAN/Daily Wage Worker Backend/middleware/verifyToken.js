const jwt = require("jsonwebtoken");

// This function runs BEFORE the actual route handler.
// It checks for a valid token in the request header.
// If valid, it attaches the decoded user info to req.user and lets the request continue.
// If missing or invalid, it stops the request here with a 401 error.

function verifyToken(req, res, next) {

    const authHeader = req.headers["authorization"];   // expected format: "Bearer <token>"

    if (!authHeader) {
        return res.status(401).json({
            message: "No token provided. Please log in."
        });
    }

    const token = authHeader.split(" ")[1];   // splits "Bearer xxxxx" -> ["Bearer", "xxxxx"]

    if (!token) {
        return res.status(401).json({
            message: "Malformed token. Please log in again."
        });
    }

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;   // now every route below can access req.user.id and req.user.role
        next();               // token is valid, continue to the actual route

    }
    catch (error) {

        return res.status(401).json({
            message: "Invalid or expired token. Please log in again."
        });

    }

}

module.exports = verifyToken;
