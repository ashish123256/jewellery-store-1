const mongoose = require('mongoose');
const mySecret = process.env.MONGO_URI;


const connectDb = async () => {
  try {
    await mongoose.connect(mySecret)
    console.log("db connected")
    
  }
  catch (error) {
    console.error(error);
  }
}

module.exports = { connectDb }