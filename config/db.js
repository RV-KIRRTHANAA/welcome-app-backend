const mongoose = require('mongoose')

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI

  if (!mongoUri) {
    console.error('MongoDB connection error: MONGO_URI is not set in the server/.env file')
    process.exit(1)
  }

  try {
    console.log('MongoDB URI loaded:', mongoUri)
    await mongoose.connect(mongoUri)
    console.log('MongoDB connected')
  } catch (error) {
    console.error('MongoDB connection error:', error)
    process.exit(1)
  }
}

module.exports = connectDB
