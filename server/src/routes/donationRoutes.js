
const express = require('express')
const router = express.Router()

const {
  createDonation,
  updateDonation,
  deleteDonation,
  getMyDonations,
  getAvailableDonations,
  acceptDonation,
  getMyAcceptedDonations,
  confirmDonationReceived,
} = require('../controllers/donationController')

const {
  protect,
  authorizeDonor,
  authorizeRecipient,
} = require('../middleware/authMiddleware')

// Donor routes
router.post('/', protect, authorizeDonor, createDonation)
router.get('/my-donations', protect, authorizeDonor, getMyDonations)
router.patch('/:id', protect, authorizeDonor, updateDonation)
router.delete('/:id', protect, authorizeDonor, deleteDonation)

// Recipient routes
router.patch('/:id/confirm-received', protect, authorizeRecipient, confirmDonationReceived)

router.get(
  '/available',
  protect,
  authorizeRecipient,
  getAvailableDonations
)

router.patch(
  '/:id/accept',
  protect,
  authorizeRecipient,
  acceptDonation
)

router.get(
  '/my-accepted-donations',
  protect,
  authorizeRecipient,
  getMyAcceptedDonations
)

module.exports = router
