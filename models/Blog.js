const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  blogContent: {
    type: String,
    required: true
  },
  author: {
    type: String,
    required: true
  },
  timestamps: {
    type: Date,
    default: Date.now
  }
}, { timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } });

module.exports = mongoose.model('Blog', blogSchema);
