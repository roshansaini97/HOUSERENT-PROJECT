const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  type: String, // 'owner' or 'renter'
});

module.exports = mongoose.model("User", userSchema);
