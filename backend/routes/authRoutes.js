const express = require("express");
const { registerUser, loginUser, getMe } = require("../controllers/authController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.post("/register", registerUser); // anyone
router.post("/login", loginUser); // anyone
router.get("/me", protect, getMe); // logged-in user only

module.exports = router;
