const WeeklySchedule =require("../models/WeeklySchedule.js");

exports.saveSchedule = async (req, res) => {
  try {
    const { schedule } = req.body;

    let existing = await WeeklySchedule.findOne();

    if (existing) {
      existing.schedule = schedule;
      await existing.save();

      return res.json({ message: "Schedule updated successfully", data: existing });
    }

    const newSchedule = await WeeklySchedule.create({
      schedule
    });

    res.json({ message: "Schedule saved successfully", data: newSchedule });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getSchedule = async (req, res) => {
  try {
    const schedule = await WeeklySchedule.findOne();

    res.json(schedule || { schedule: [] });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};