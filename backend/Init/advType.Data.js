const path = require('path');
const dotenv = require('dotenv');

// Load .env from parent directory
dotenv.config({ path: path.resolve(__dirname, '../.env') });

console.log("MONGO_URI:", process.env.MONGO_URI); 

const mongoose = require('mongoose');
const advertismentType = require('../models/Advertisment_types.model');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Database connected");
  } catch (err) {
    console.error("❌ Database connection error:", err.message);
  }
};

const data = [
  { Name: "Rent" },
  { Name: "Sale" }
];

const initDB = async () => {
  try {
    await advertismentType.deleteMany({});
    await advertismentType.insertMany(data);
    console.log("✅ Data inserted");
  } catch (err) {
    console.error("❌ Data insert error:", err.message);
  }
};

const start = async () => {
  await connectDB();
  await initDB();
};

start();
