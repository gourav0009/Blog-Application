const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Authentication middleware: verifies the JWT sent in the Authorization
// header and attaches the corresponding user to req.user. This answers
// "who is the user?" for every route that uses it.
//
// Ownership checks ("does this user own this resource?") happen separately,
// inside the controllers, because they depend on the specific resource
// being accessed (see blogController.updateBlog / deleteBlog).
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Not authorized. Please log in and try again.",
      });
    }

    const token = authHeader.split(" ")[1];

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({
        message: "Session expired or invalid. Please log in again.",
      });
    }

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({
        message: "The user for this session no longer exists.",
      });
    }

    req.user = user; // available to every downstream handler
    next();
  } catch (error) {
    res.status(500).json({ message: "Server error during authentication." });
  }
};

module.exports = { protect };
