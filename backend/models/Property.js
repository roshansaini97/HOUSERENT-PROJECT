const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema({
  userID: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  prop: {
    Type: String,
    AdType: String,
    Address: String,
  },
  isAvailable: Boolean,
  ownerContact: String,
  propAmt: Number,
  images: [String], // URLs
  addInfo: String,
});

module.exports = mongoose.model("Property", propertySchema);
