const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
    commenterName: {type: String, required: true},
    commentText: {type: String, required: true},
    commentedAt: {type: Date, default: Date.now}
});

const blogSchema = new mongoose.Schema({
    title: {type: String, required: true},
    content: {type: String, required: true},
    authorName: {type: String, required: true},
    likes:{type:[String], default:[]},
    comments: [commentSchema],
    createdAt: {type: Date, default: Date.now}
});

const Blog = mongoose.model('Blog', blogSchema);
module.exports = Blog ;