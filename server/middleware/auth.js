const jwt = require("jsonwebtoken");
// const User = require("../models/User"); // Optional: Enable if you need to fetch full user details

const JWT_SECRET = process.env.JWT_SECRET || "secretkey";

// ✅ Basic token verification and user extraction
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    console.warn("⛔ No token provided in Authorization header");
    return res.status(401).json({ message: "Access Denied: No Token Provided" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // Contains id, role, etc.
    console.log("✅ Decoded token:", req.user); // 🔍 Key debug log
    next();
  } catch (err) {
    console.error("❌ Token verification failed:", err.message);
    return res.status(401).json({ message: "Invalid or Expired Token" });
  }
};

// ✅ Allow only club_head
const isClubHead = (req, res, next) => {
  if (req.user.role === "club_head") return next();
  return res.status(403).json({ message: "Access Denied: Club Head only." });
};

// ✅ Allow only faculty or admin
const isFacultyOrAdmin = (req, res, next) => {
  if (req.user.role === "faculty" || req.user.role === "admin") return next();
  return res.status(403).json({ message: "Access Denied: Faculty or Admin only." });
};

// ✅ Allow only admin
const isAdmin = (req, res, next) => {
  if (req.user.role === "admin") return next();
  return res.status(403).json({ message: "Access Denied: Admin only." });
};

module.exports = {
  verifyToken,
  isClubHead,
  isFacultyOrAdmin,
  isAdmin // ✅ ADDED EXPORT
};
