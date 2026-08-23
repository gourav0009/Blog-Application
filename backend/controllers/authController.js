const User = require("../models/User");
const generateToken = require("../utils/generateToken");

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public (anyone can register)
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required." });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match." });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({ message: "An account with that email already exists." });
    }

    const user = await User.create({ name, email, password });

    res.status(201).json({
      user: user.toJSON(),
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Log in an existing user
// @route   POST /api/auth/login
// @access  Public (anyone can attempt to log in)
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    // select("+password") because the schema hides password by default
    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    res.status(200).json({
      user: user.toJSON(),
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get the currently authenticated user's info
// @route   GET /api/auth/me
// @access  Private (requires a valid token)
const getMe = async (req, res, next) => {
  try {
    // req.user was attached by the `protect` auth middleware
    res.status(200).json({ user: req.user.toJSON() });
  } catch (error) {
    next(error);
  }
};

module.exports = { registerUser, loginUser, getMe };
