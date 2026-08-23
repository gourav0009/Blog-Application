const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"],
      maxlength: [150, "Title must be at most 150 characters"],
    },
    content: {
      type: String,
      required: [true, "Content is required"],
      minlength: [10, "Content must be at least 10 characters"],
    },
    // Relationship: every blog belongs to exactly one user (the author).
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

// Index author so "my blogs" / ownership lookups are fast.
blogSchema.index({ author: 1, createdAt: -1 });

module.exports = mongoose.model("Blog", blogSchema);
