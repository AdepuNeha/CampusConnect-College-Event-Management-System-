const mongoose = require("mongoose");

const replySchema = new mongoose.Schema({
  message: String,
  repliedBy: String,
  repliedAt: Date,
});

const discussionSchema = new mongoose.Schema({
  title: String,
  message: String,
  category: String,
  askedBy: String,
  replies: [replySchema],
}, { timestamps: true });

module.exports = mongoose.model("Discussion", discussionSchema);
