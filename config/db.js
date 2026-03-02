const mongoose = require('mongoose')

const connectDB = async () => {
  const db = await mongoose.connect(process.env.MONGO_URI)
  try {
    console.log(`Mongo DB connected in mongodb://${db.connection.host}:${db.connection.port}`.cyan.underline.bgRed);
  } catch (err) {
    console.log(`Mongo DB not connected  ${err.stack}`);
  }
}

module.exports = connectDB