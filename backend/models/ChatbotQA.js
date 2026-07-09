const mongoose = require('mongoose');

const chatbotQASchema = new mongoose.Schema({
  keywords: {
    type: [String],
    required: true,
    index: true // index for faster keyword lookup matching
  },
  response: {
    type: String,
    required: true
  },
  category: {
    type: String,
    default: 'general'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('ChatbotQA', chatbotQASchema);
