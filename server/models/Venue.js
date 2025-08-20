// server/models/Venue.js
const mongoose = require("mongoose");

const venueSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: String,
  capacity: Number
});

module.exports = mongoose.model("Venue", venueSchema);
