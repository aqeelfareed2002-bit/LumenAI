const express = require('express');
const cors = require('cors');
require('dotenv').config();
const app=express();
const connectDB=require('./config/db');
const userRoutes=require('./routes/userRoutes');
const contactRoutes=require('./routes/contactRoutes');
const projectRoutes = require('./routes/projectRoutes');
const authRoutes=require('./routes/auth');
const scheduleRoutes=require("./routes/scheduleRoutes");
const booking=require("./routes/bookingRoutes");


connectDB();

app.use(cors({
  origin: 'http://localhost:3000', 
  credentials: true,              
}));
app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/contact',contactRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/auth',authRoutes);
app.use("/api/schedule", scheduleRoutes);
app.use("/api/booking",booking);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});