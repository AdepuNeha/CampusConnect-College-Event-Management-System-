const User = require("../models/User");


function isAdmin(req, res, next) {
  try {
    if (req.user && req.user.role === "admin") {
      return next(); // ✅ Allow access to admin
    } else {
      return res.status(403).json({ message: "Access denied: Admins only." });
    }
  } catch (error) {
    console.error("Error in isAdmin middleware:", error);
    return res.status(500).json({ message: "Internal server error in isAdmin middleware" });
  }
}

module.exports = isAdmin;
