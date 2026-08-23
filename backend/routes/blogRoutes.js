const express = require("express");
const {
  createBlog,
  getBlogs,
  getBlogById,
  getMyBlogs,
  updateBlog,
  deleteBlog,
} = require("../controllers/blogController");
const { protect } = require("../middleware/auth");

const router = express.Router();

// Every blog route requires a logged-in user.
router.use(protect);

// IMPORTANT: /mine must be declared before /:id, otherwise Express would
// treat "mine" as a blog id and pass it to getBlogById instead.
router.get("/mine", getMyBlogs);

router.route("/")
  .get(getBlogs)
  .post(createBlog);

router.route("/:id")
  .get(getBlogById)
  .put(updateBlog)     // ownership verified inside the controller
  .delete(deleteBlog);  // ownership verified inside the controller

module.exports = router;
