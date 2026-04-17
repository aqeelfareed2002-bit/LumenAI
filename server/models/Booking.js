const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: Date, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  startHour: { type: Number, required: true }, // Numeric for comparison
  endHour: { type: Number, required: true },   // Numeric for comparison
}, { timestamps: true });

module.exports = mongoose.model("Booking", BookingSchema);