const express=require("express");
const { saveBooking, getAllBookings, deleteBooking,getMyBookings } =require("../controllers/bookingController.js");

const router = express.Router();

router.post("/save", saveBooking);
router.get("/all", getAllBookings);
router.delete("/delete/:id", deleteBooking);
router.get("/my-bookings/:userId",getMyBookings);

module.exports= router;