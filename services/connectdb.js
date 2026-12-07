const mongoose = require('mongoose');

const connectD = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('db');
  } catch (err) {
    console.error(err.message);
  }
};

module.exports = connectD;