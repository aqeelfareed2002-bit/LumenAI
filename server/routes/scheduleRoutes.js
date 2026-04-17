const express = require('express');
const router = express.Router();
const { saveSchedule, getSchedule } =require("../controllers/scheduleController.js");

router.post("/save", saveSchedule);
router.get("/get", getSchedule);

module.exports=router;