const mongoose = require('mongoose');
const Registration = require('../models/Registration');

async function connectDB() {
  await mongoose.connect(process.env.MONGO_URI);
  await Registration.updateMany({ status: { $exists: false } }, { $set: { status: 'registered' } });
  console.log('MongoDB connected');
}

module.exports = connectDB;
