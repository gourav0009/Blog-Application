const Blog = require("../models/Blog");

// @desc    Create a new blog
// @route   POST /api/blogs
// @access  Private (any logged-in user)
const createBlog = async (req, res, next) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required." });
    }

    const blog = await Blog.create({
      title,
      content,
      author: req.user._id, // ownership is set from the authenticated user, never from the request body
    });

    const populated = await blog.populate("author", "name email");
    res.status(201).json({ blog: populated });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all blogs (with author info), newest first
// @route   GET /api/blogs
// @access  Private (any logged-in user can read all blogs)
const getBlogs = async (req, res, next) => {
  try {
    const blogs = await Blog.find()
      .populate("author", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({ blogs });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single blog by id
// @route   GET /api/blogs/:id
// @access  Private (any logged-in user)
const getBlogById = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("author", "name email");

    if (!blog) {
      return res.status(404).json({ message: "Blog not found." });
    }

    res.status(200).json({ blog });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all blogs written by the currently authenticated user
// @route   GET /api/blogs/mine
// @access  Private
const getMyBlogs = async (req, res, next) => {
  try {
    const blogs = await Blog.find({ author: req.user._id })
      .populate("author", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({ blogs });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a blog
// @route   PUT /api/blogs/:id
// @access  Private — owner only. The backend re-checks ownership here
//          regardless of what the frontend shows or hides, so a forged
//          request against another user's blog id is rejected.
const updateBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found." });
    }

    if (blog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to edit a blog that isn't yours.",
      });
    }

    const { title, content } = req.body;
    if (title !== undefined) blog.title = title;
    if (content !== undefined) blog.content = content;

    await blog.save();
    const populated = await blog.populate("author", "name email");

    res.status(200).json({ blog: populated });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a blog
// @route   DELETE /api/blogs/:id
// @access  Private — owner only, enforced server-side the same way as update.
const deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found." });
    }

    if (blog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete a blog that isn't yours.",
      });
    }

    await blog.deleteOne();

    res.status(200).json({ message: "Blog deleted successfully.", id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBlog,
  getBlogs,
  getBlogById,
  getMyBlogs,
  updateBlog,
  deleteBlog,
};
