
const express = require('express')
const router = express.Router()

const {
  getAvailablePickups,
  acceptPickup,
  getMyAssignedPickups,
  markPickupAsPickedUp,
} = require('../controllers/volunteerController')
const {
  protect,
} = require('../middleware/authMiddleware')

// Get accepted donations waiting for volunteer pickup
router.get('/available-pickups', protect, (req, res, next) => {
  if (req.user.role !== 'volunteer') {
    return res.status(403).json({
      success: false,
      message: 'Only volunteers can access available pickups.',
    })
  }

  next()
}, getAvailablePickups)

// Accept a pickup assignment
router.patch('/:id/accept', protect, (req, res, next) => {
  if (req.user.role !== 'volunteer') {
    return res.status(403).json({
      success: false,
      message: 'Only volunteers can accept pickup assignments.',
    })
  }

  next()
}, acceptPickup)

// Get pickups assigned to the logged-in volunteer
router.get('/my-assigned-pickups', protect, (req, res, next) => {
  if (req.user.role !== 'volunteer') {
    return res.status(403).json({
      success: false,
      message: 'Only volunteers can access assigned pickups.',
    })
  }

  next()
}, getMyAssignedPickups)

// Mark an assigned donation as picked up
router.patch('/:id/picked-up', protect, (req, res, next) => {
  if (req.user.role !== 'volunteer') {
    return res.status(403).json({
      success: false,
      message: 'Only volunteers can update pickup status.',
    })
  }

  next()
}, markPickupAsPickedUp)

module.exports = router
