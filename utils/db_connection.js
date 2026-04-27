const mongoose = require('mongoose')
const dns = require('dns').promises

// Fix DNS resolution issue
dns.setServers(['1.1.1.1', '8.8.8.8'])

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      retryWrites: true,
    })
    console.log('Connected to MongoDB')
  } catch (err) {
    console.error('Error connecting to MongoDB:')
    console.error('Code:', err.code)
    console.error('Message:', err.message)
    console.error('\nTroubleshooting tips:')
    console.error('1. Check your internet connection')
    console.error('2. Verify MongoDB Atlas cluster is running')
    console.error('3. Ensure your IP is whitelisted in MongoDB Atlas (Network Access)')
    console.error('4. Try using a local MongoDB: mongodb://localhost:27017/suggestions-db')
    console.error('\nRetrying in 5 seconds...')
    
    setTimeout(() => connectDB(), 5000)
  }
}

connectDB()