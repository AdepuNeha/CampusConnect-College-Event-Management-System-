const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String },
  role: {
    type: String,
    enum: ["student", "club_head", "faculty", "admin"],
    default: "student"
  },
  clubName: { type: String } // only if club_head
});

module.exports = mongoose.model("User", UserSchema);
