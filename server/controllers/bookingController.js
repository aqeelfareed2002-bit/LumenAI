const Booking = require("../models/Booking.js");

// Helper: convert "1:00 PM" => 13
const parseHour = (t) => {
  let [h, m] = t.split(":");
  h = parseInt(h);
  if (t.toLowerCase().includes("pm") && h !== 12) h += 12;
  if (t.toLowerCase().includes("am") && h === 12) h = 0;
  return h;
};

exports.saveBooking = async (req, res) => {
  try {
    const { userId, date, startTime, endTime } = req.body;

    if (!userId || !date || !startTime || !endTime) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const bookingDate = new Date(date);
    const startHour = parseHour(startTime);
    const endHour = parseHour(endTime);

    // Check overlapping bookings using numeric hours
    const existing = await Booking.find({
      date: { $eq: bookingDate },
      $or: [
        { $and: [{ startHour: { $lte: startHour } }, { endHour: { $gt: startHour } }] },
        { $and: [{ startHour: { $lt: endHour } }, { endHour: { $gte: endHour } }] },
        { $and: [{ startHour: { $gte: startHour } }, { endHour: { $lte: endHour } }] }
      ]
    });

    if (existing.length > 0) {
      return res.status(400).json({ message: "Selected time slot already booked." });
    }

    const booking = new Booking({
      userId,
      date: bookingDate,
      startTime,
      endTime,
      startHour,
      endHour
    });

    await booking.save();
    res.json({ message: "Booking saved", booking });

  } catch (err) {
    console.error("Booking save error:", err);
    res.status(500).json({ message: "Server error: " + err.message });
  }
};

// Get all bookings
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("userId", "userName") // populate userName from User collection
      .sort({ date: 1 });

    // Map to include userName directly in response
    const bookingsWithName = bookings.map(b => ({
      _id: b._id,
      userName: b.userId.userName, // populated value
      date: b.date,
      startTime: b.startTime,
      endTime: b.endTime,
      startHour: b.startHour,
      endHour: b.endHour
    }));

    res.json({ bookings: bookingsWithName });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};


exports.getMyBookings = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ message: "userId is required." });
    }

    const bookings = await Booking.find({ userId }).sort({ date: 1 });

    res.json({ bookings });
  } catch (err) {
    console.error("Get my bookings error:", err);
    res.status(500).json({ message: err.message });
  }
};


// Delete booking
exports.deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;
    await Booking.findByIdAndDelete(id);
    res.json({ message: "Booking deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};