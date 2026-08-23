const jwt = require("jsonwebtoken");

// Signs a JWT that encodes the user's id. This id is what every protected
// route and ownership check later relies on (via the auth middleware).
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

module.exports = generateToken;
