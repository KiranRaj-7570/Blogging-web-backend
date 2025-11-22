const Blog= require('../models/blog.model');



exports.GetBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find({}).sort({ createdAt: -1 });
        res.json({user:req.user.name, blogs: blogs.map(blog => ({Id:blog._id,title: blog.title, authorName: blog.authorName}))});
    } catch (err) {
        console.log(err.message);
        res.send(err.message);
    }
}

exports.CreateBlog = async (req, res) => {
    try {
        if (!req.body.title || !req.body.content) 
        {
            return res.status(400).json({ error: "Title and content are required" });
        }
        const newBlog = new Blog(req.body);
        newBlog.authorName = req.user.name;
        await newBlog.save();
        res.json({ message: "Blog created successfully", blog: newBlog });
    } catch (err) {
        console.log(err.message);
        res.send(err.message);
    }   
}

exports.GetBlogById = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) {
            return res.status(404).send('Blog not found');
        }   
        res.json({ title: blog.title, content: blog.content, authorName: blog.authorName, createdAt: blog.createdAt ,comments:blog.comments,likes:blog.likes.length});
    } catch (err) {
        console.log(err.message);
        res.send(err.message);
    }
}

exports.UserProfile = async (req, res) => {
    try {
        const blogs = await Blog.find({authorName: req.user.name}).sort({ createdAt: -1 });

        if (!req.user) {
            return res.status(404).send('User not found');
        }
          res.json({user: {name: req.user.name, email: req.user.email}, blogs: (blogs).map(blog => ({title: blog.title, content: blog.content, createdAt: blog.createdAt}))   });

    } catch (err) {
        console.log(err.message);
        res.send(err.message);
    }
}

exports.UpdateBlog = async (req, res) => {
    try {
        const blog = await Blog.findByIdAndUpdate(req.params.id, req.body,{ new: true});
        if (!blog) {
            return res.status(404).send('Blog not found');
        }   
        res.json({ message: "Blog updated successfully", blog });
    } catch (err) {
        console.log(err.message);
        res.send(err.message);
    }       
}

exports.DeleteBlog = async (req, res) => {
    try {
        const blog = await Blog.findByIdAndDelete(req.params.id);
        if (!blog) {
            return res.status(404).send('Blog not found');
        }   
        res.json({ message: "Blog deleted successfully" });
    } catch (err) {     
        console.log(err.message);
        res.send(err.message);
    }
}

exports.AddComment = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) {
            return res.status(404).send('Blog not found');
        }
        const comment = {
            commenterName: req.user.name,
            commentText: req.body.commentText
        };
        blog.comments.push(comment);
        await blog.save();
        res.json({ message: "Comment added successfully", comment });
    } catch (err) {
        console.log(err.message);
        res.send(err.message);
    }
}

exports.UpdateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { commentText } = req.body;

    const blog = await Blog.findById(req.params.blogId);
    if (!blog) return res.status(404).json({ error: "Blog not found" });

    const comment = blog.comments.id(commentId);
    if (!comment) return res.status(404).json({ error: "Comment not found" });

    comment.commentText = commentText;     
    await blog.save();

    res.json({ message: "Comment updated successfully", comment });
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: err.message });
  }
};


exports.DeleteComment= async (req, res) => {
    try {
        const { blogId, commentId } = req.params;
        const blog = await Blog.findById(blogId);
        if (!blog) {
            return res.status(404).send('Blog not found');
        }
        const comment = blog.comments.id(commentId);
        if (!comment) {
            return res.status(404).send('Comment not found');
        }
        blog.comments = blog.comments.filter(c => c._id.toString() !== commentId);
        await blog.save();
        res.json({ message: "Comment deleted successfully" });
    } catch (err) {
        console.log(err.message);
        res.status(500).json({ error: err.message});   
    }
}

exports.LikeBlog = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) {
            return res.status(404).send('Blog not found');
        }
        const username = req.user.name;
        if (blog.likes.includes(username)) {
            blog.likes = blog.likes.filter(name => name !== username);
            await blog.save();
            return res.json({ message: "Blog unliked successfully", likes: blog.likes.length });
        }
        blog.likes.push(username);
        await blog.save();
        res.json({ message: "Blog liked successfully", likes: blog.likes.length });
    }
    catch (err) {
        console.log(err.message);
        res.status(500).json({ error: err.message })
    }
}