const express = require('express')
const router = express.Router()

const {
  getPlatformStats,
  getAllUsers,
  updateUserStatus,
} = require('../controllers/adminController')

const {
  protect,
  authorizeAdmin,
} = require('../middleware/authMiddleware')

// Admin dashboard statistics
router.get('/stats', protect, authorizeAdmin, getPlatformStats)

// Get all registered users
router.get('/users', protect, authorizeAdmin, getAllUsers)

router.patch('/users/:id/status', protect, authorizeAdmin, updateUserStatus)

module.exports = router