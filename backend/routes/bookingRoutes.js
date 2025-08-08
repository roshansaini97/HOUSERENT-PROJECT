const express = require("express");
const router = express.Router();
const { bookProperty, getBookings } = require("../controllers/bookingController");

router.post("/add", bookProperty);
router.get("/", getBookings);

module.exports = router;
