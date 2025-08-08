const Booking = require("../models/Booking");

exports.bookProperty = async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json({ message: "Property booked successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate("propertyId userId ownerId");
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
