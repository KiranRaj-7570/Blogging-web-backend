const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blogController');
const verifyToken = require('../middlewares/verifyToken');

router.get('/blogs', verifyToken,blogController.GetBlogs);
router.post('/blogs/new',verifyToken, blogController.CreateBlog);
router.post('/blogs/:id/comment',verifyToken,blogController.AddComment)
router.post('/blogs/:id/like',verifyToken,blogController.LikeBlog)
router.put('/blogs/:id',verifyToken, blogController.UpdateBlog);
router.delete('/blogs/:id', verifyToken, blogController.DeleteBlog)
router.put('/blogs/:blogId/comment/:commentId', verifyToken, blogController.UpdateComment);
router.delete('/blogs/:blogId/comment/:commentId', verifyToken, blogController.DeleteComment);
router.get('/blogs/:id', blogController.GetBlogById);
router.get('/profile', verifyToken, blogController.UserProfile);

module.exports = router;