const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  author: {
    type: String,
    required: true
  },
  year: Number,
  available: {
    type: Boolean,
    default: true
  }
});

// Export the Model (NOT the schema)
module.exports = mongoose.model('Books', bookSchema);
