
const prisma = require('../config/prisma')

// Get accepted donations that are waiting for a volunteer
const getAvailablePickups = async (req, res) => {
  try {
    const donations = await prisma.donation.findMany({
      where: {
        status: 'accepted',
        volunteerId: null,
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
    console.error('Get available pickups error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve available pickups.',
    })
  }
}


// Accept a pickup assignment
const acceptPickup = async (req, res) => {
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
        status: 'accepted',
        volunteerId: null,
      },
      data: {
        volunteerId: req.user.id,
      },
    })

    if (result.count === 0) {
      return res.status(409).json({
        success: false,
        message: 'This pickup is no longer available.',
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
        volunteer: {
          select: {
            name: true,
          },
        },
      },
    })

    return res.status(200).json({
      success: true,
      message: 'Pickup successfully assigned to you.',
      donation,
    })
  } catch (error) {
    console.error('Accept pickup error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to accept this pickup.',
    })
  }
}


// Get pickups assigned to the logged-in volunteer
const getMyAssignedPickups = async (req, res) => {
  try {
    const donations = await prisma.donation.findMany({
      where: {
        volunteerId: req.user.id,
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
    console.error('Get assigned pickups error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve assigned pickups.',
    })
  }
}


// Mark an assigned donation as picked up
const markPickupAsPickedUp = async (req, res) => {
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
        volunteerId: req.user.id,
        status: 'accepted',
      },
      data: {
        status: 'picked_up',
      },
    })

    if (result.count === 0) {
      return res.status(409).json({
        success: false,
        message: 'This pickup cannot be marked as picked up.',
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
        volunteer: {
          select: {
            name: true,
          },
        },
      },
    })

    return res.status(200).json({
      success: true,
      message: 'Donation successfully marked as picked up.',
      donation,
    })
  } catch (error) {
    console.error('Mark pickup as picked up error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to update pickup status.',
    })
  }
}


module.exports = {
  getAvailablePickups,
  acceptPickup,
  getMyAssignedPickups,
  markPickupAsPickedUp,
}
