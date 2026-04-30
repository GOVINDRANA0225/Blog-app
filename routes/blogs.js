const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');

// Middleware to check authentication
const ensureAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/login');
};

// Get all blogs
router.get('/blogs', async (req, res) => {
  try {
    const blogs = await Blog.find();
    res.render('blogs', { blogs, user: req.user });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Show new blog form
router.get('/blogs/new', ensureAuthenticated, (req, res) => {
  res.render('blog-new', { user: req.user });
});

// Create a new blog
router.post('/blogs', ensureAuthenticated, async (req, res) => {
  try {
    const { blogContent } = req.body;
    const blog = new Blog({
      blogContent,
      author: req.user.email
    });
    await blog.save();
    res.redirect('/blogs');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Show edit blog form
router.get('/blogs/:id/edit', ensureAuthenticated, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).send('Blog not found');
    
    // Check if user is the author
    if (blog.author !== req.user.email) {
      return res.status(403).send('Unauthorized');
    }
    
    res.render('blog-edit', { blog, user: req.user });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Update a blog
router.put('/blogs/:id', ensureAuthenticated, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).send('Blog not found');
    
    if (blog.author !== req.user.email) {
      return res.status(403).send('Unauthorized');
    }
    
    blog.blogContent = req.body.blogContent;
    await blog.save();
    res.redirect('/blogs');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Delete a blog
router.delete('/blogs/:id', ensureAuthenticated, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).send('Blog not found');
    
    if (blog.author !== req.user.email) {
      return res.status(403).send('Unauthorized');
    }
    
    await Blog.findByIdAndRemove(req.params.id);
    res.redirect('/blogs');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;
