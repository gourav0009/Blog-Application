const mongoose = require("mongoose");

// Connects to MongoDB using the connection string in MONGO_URI.
// The app fails fast (and loudly) if the database is unreachable,
// since nothing in this API works without a database connection.
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
