
const express = require('express')

const router = express.Router()

// Check backend health
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'CivicFoodRescue API is healthy!',
    timestamp: new Date(),
  })
})

module.exports = router
