
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()

const healthRoutes = require('./routes/healthRoutes')
const databaseRoutes = require('./routes/databaseRoutes')
const authRoutes = require('./routes/authRoutes')
const donationRoutes = require('./routes/donationRoutes')
const volunteerRoutes = require('./routes/volunteerRoutes')
const adminRoutes = require('./routes/adminRoutes')
const aiRoutes = require('./routes/aiRoutes')

// Middleware
app.use(cors())
app.use(express.json())

// API Routes
app.use('/api/health', healthRoutes)
app.use('/api/database', databaseRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/donations', donationRoutes)
app.use('/api/volunteers', volunteerRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/ai', aiRoutes)

// Test API route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to CivicFoodRescue API!',
    status: 'Backend is running successfully',
  })
})

// Server port
const PORT = process.env.PORT || 5000

// Start server
app.listen(PORT, () => {
  console.log(`CivicFoodRescue server running on port ${PORT}`)
})
