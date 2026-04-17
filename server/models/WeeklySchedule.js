const mongoose=require("mongoose");

const daySchema = new mongoose.Schema({
  day: { type: String, required: true }, // Mon, Tue, etc

  open: { type: Boolean, default: false },

  openTime: { type: String },   // "08:00 AM"
  closeTime: { type: String },  // "05:00 PM"

  breakEnabled: { type: Boolean, default: false },
  breakStart: { type: String },
  breakEnd: { type: String }
});

const weeklyScheduleSchema = new mongoose.Schema({
  timezone: {
    type: String,
    default: "America/Phoenix" // Arizona (Maricopa)
  },

  schedule: [daySchema]

}, { timestamps: true });

module.exports=mongoose.model('WeeklySchedule', weeklyScheduleSchema);