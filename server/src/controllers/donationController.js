
const prisma = require('../config/prisma')

const createDonation = async (req, res) => {
  try {
    const {
      foodName,
      category,
      description,
      quantity,
      quantityUnit,
      preparationDate,
      bestBeforeDate,
      pickupDeadline,
      storageInstructions,
      allergenInformation,
    } = req.body

    if (
      !foodName ||
      !category ||
      quantity === undefined ||
      quantity === null ||
      quantity === '' ||
      !quantityUnit ||
      !pickupDeadline
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required donation details.',
      })
    }

    const parsedQuantity = Number(quantity)

    if (!Number.isFinite(parsedQuantity) || parsedQuantity <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be a number greater than zero.',
      })
    }

    const deadline = new Date(pickupDeadline)

    if (Number.isNaN(deadline.getTime()) || deadline <= new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid future pickup deadline.',
      })
    }

    const newDonation = await prisma.donation.create({
      data: {
        foodName: foodName.trim(),
        category,
        description: description?.trim() || null,
        quantity: parsedQuantity,
        quantityUnit,
        preparationDate: preparationDate
          ? new Date(preparationDate)
          : null,
        bestBeforeDate: bestBeforeDate
          ? new Date(bestBeforeDate)
          : null,
        pickupDeadline: deadline,
        storageInstructions: storageInstructions?.trim() || null,
        allergenInformation: allergenInformation?.trim() || null,
        donorId: req.user.id,
      },
    })

    return res.status(201).json({
      success: true,
      message: 'Food donation created successfully!',
      donation: newDonation,
    })
  } catch (error) {
    console.error('Create donation error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to create food donation.',
    })
  }
}


const getMyDonations = async (req, res) => {
  try {
    const donations = await prisma.donation.findMany({
      where: {
        donorId: req.user.id,
      },
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        recipient: {
          select: {
            name: true,
          },
        },
      },
    })

    return res.status(200).json({
      success: true,
      count: donations.length,
      donations,
    })
  } catch (error) {
    console.error('Get donations error:', error)
    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve donations.',
    })
  }
}


const getAvailableDonations = async (req, res) => {
  try {
    const donations = await prisma.donation.findMany({
      where: {
        status: 'available',
      },
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        donor: {
          select: {
            name: true,
          },
        },
      },
    })

    return res.status(200).json({
      success: true,
      count: donations.length,
      donations,
    })
  } catch (error) {
    console.error('Get available donations error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve available donations.',
    })
  }
}


// Update an existing donation
const updateDonation = async (req, res) => {
  try {
    const donationId = Number(req.params.id)

    if (!Number.isInteger(donationId) || donationId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid donation ID.',
      })
    }

    const {
      foodName,
      category,
      description,
      quantity,
      quantityUnit,
      preparationDate,
      bestBeforeDate,
      pickupDeadline,
      storageInstructions,
      allergenInformation,
    } = req.body

    if (
      !foodName ||
      !category ||
      quantity === undefined ||
      quantity === null ||
      quantity === '' ||
      !quantityUnit ||
      !pickupDeadline
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required donation details.',
      })
    }

    const parsedQuantity = Number(quantity)

    if (!Number.isFinite(parsedQuantity) || parsedQuantity <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be a number greater than zero.',
      })
    }

    const deadline = new Date(pickupDeadline)

    if (Number.isNaN(deadline.getTime()) || deadline <= new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid future pickup deadline.',
      })
    }

    const result = await prisma.donation.updateMany({
      where: {
        id: donationId,
        donorId: req.user.id,
        status: 'available',
      },
      data: {
        foodName: foodName.trim(),
        category,
        description: description?.trim() || null,
        quantity: parsedQuantity,
        quantityUnit,
        preparationDate: preparationDate
          ? new Date(preparationDate)
          : null,
        bestBeforeDate: bestBeforeDate
          ? new Date(bestBeforeDate)
          : null,
        pickupDeadline: deadline,
        storageInstructions: storageInstructions?.trim() || null,
        allergenInformation: allergenInformation?.trim() || null,
      },
    })

    if (result.count === 0) {
      return res.status(404).json({
        success: false,
        message: 'Donation not found or it is no longer available for editing.',
      })
    }

    const updatedDonation = await prisma.donation.findUnique({
      where: {
        id: donationId,
      },
    })

    return res.status(200).json({
      success: true,
      message: 'Donation updated successfully!',
      donation: updatedDonation,
    })
  } catch (error) {
    console.error('Update donation error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to update donation.',
    })
  }
}


// Accept an available donation
const acceptDonation = async (req, res) => {
  try {
    const donationId = Number(req.params.id)

    if (!Number.isInteger(donationId) || donationId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid donation ID.',
      })
    }

    const result = await prisma.donation.updateMany({
      where: {
        id: donationId,
        status: 'available',
        recipientId: null,
      },
      data: {
        status: 'accepted',
        recipientId: req.user.id,
      },
    })

    if (result.count === 0) {
      return res.status(409).json({
        success: false,
        message: 'This donation is no longer available.',
      })
    }

    const donation = await prisma.donation.findUnique({
      where: {
        id: donationId,
      },
      include: {
        donor: {
          select: {
            name: true,
          },
        },
        recipient: {
          select: {
            name: true,
          },
        },
      },
    })

    return res.status(200).json({
      success: true,
      message: 'Donation accepted successfully!',
      donation,
    })
  } catch (error) {
    console.error('Accept donation error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to accept donation.',
    })
  }
}

// Get donations accepted by the logged-in recipient
const getMyAcceptedDonations = async (req, res) => {
  try {
    const donations = await prisma.donation.findMany({
      where: {
        recipientId: req.user.id,
        status: {
  in: ['accepted', 'picked_up', 'completed'],
},
      },
      orderBy: {
        updatedAt: 'desc',
      },
      include: {
        donor: {
          select: {
            name: true,
          },
        },
      },
    })

    return res.status(200).json({
      success: true,
      count: donations.length,
      donations,
    })
  } catch (error) {
    console.error('Get accepted donations error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve accepted donations.',
    })
  }
}


// Confirm receipt of a picked-up donation
const confirmDonationReceived = async (req, res) => {
  try {
    const donationId = Number(req.params.id)

    if (!Number.isInteger(donationId) || donationId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid donation ID.',
      })
    }

    const result = await prisma.donation.updateMany({
      where: {
        id: donationId,
        recipientId: req.user.id,
        status: 'picked_up',
      },
      data: {
        status: 'completed',
      },
    })

    if (result.count === 0) {
      return res.status(409).json({
        success: false,
        message: 'This donation cannot be confirmed as received.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Donation receipt successfully confirmed.',
    })
  } catch (error) {
    console.error('Confirm donation received error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to confirm donation receipt.',
    })
  }
}
const deleteDonation = async (req, res) => {
  try {
    const donationId = Number(req.params.id)

    if (!Number.isInteger(donationId) || donationId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid donation ID.',
      })
    }

    const result = await prisma.donation.deleteMany({
      where: {
        id: donationId,
        donorId: req.user.id,
        status: 'available',
      },
    })

    if (result.count === 0) {
      return res.status(404).json({
        success: false,
        message: 'Donation not found or cannot be deleted.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Donation deleted successfully.',
    })
  } catch (error) {
    console.error('Delete donation error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to delete donation.',
    })
  }
}

module.exports = {
  createDonation,
  updateDonation,
  deleteDonation,
  getMyDonations,
  getAvailableDonations,
  acceptDonation,
  getMyAcceptedDonations,
  confirmDonationReceived,
}