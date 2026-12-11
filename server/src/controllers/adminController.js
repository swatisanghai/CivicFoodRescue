const prisma = require('../config/prisma')

// Get platform statistics
const getPlatformStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalDonations,
      totalDonors,
      totalRecipients,
      totalVolunteers,
      totalAdmins,
      availableDonations,
      acceptedDonations,
      pickedUpDonations,
      completedDonations,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.donation.count(),
      prisma.user.count({ where: { role: 'donor' } }),
      prisma.user.count({ where: { role: 'recipient' } }),
      prisma.user.count({ where: { role: 'volunteer' } }),
      prisma.user.count({ where: { role: 'admin' } }),
      prisma.donation.count({ where: { status: 'available' } }),
      prisma.donation.count({ where: { status: 'accepted' } }),
      prisma.donation.count({ where: { status: 'picked_up' } }),
      prisma.donation.count({ where: { status: 'completed' } }),
    ])

    return res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalDonations,
        totalDonors,
        totalRecipients,
        totalVolunteers,
        totalAdmins,
        availableDonations,
        acceptedDonations,
        pickedUpDonations,
        completedDonations,
      },
    })
  } catch (error) {
    console.error('Admin statistics error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve platform statistics.',
    })
  }
}

// Get all registered users
const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
  id: true,
  name: true,
  email: true,
  role: true,
  isActive: true,
  createdAt: true,
},
      orderBy: {
        createdAt: 'desc',
      },
    })

    return res.status(200).json({
      success: true,
      users,
    })
  } catch (error) {
    console.error('Get users error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve registered users.',
    })
  }
}

const updateUserStatus = async (req, res) => {
  try {
    const userId = Number(req.params.id)
    const { isActive } = req.body

    if (!Number.isInteger(userId) || userId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID.',
      })
    }

    if (typeof isActive !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'A valid account status is required.',
      })
    }

    if (userId === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'You cannot deactivate your own admin account.',
      })
    }

    if (!isActive) {
  const targetUser = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      role: true,
      isActive: true,
    },
  })

  if (!targetUser) {
    return res.status(404).json({
      success: false,
      message: 'User not found.',
    })
  }

  if (targetUser.role === 'admin' && targetUser.isActive) {
    const activeAdminCount = await prisma.user.count({
      where: {
        role: 'admin',
        isActive: true,
      },
    })

    if (activeAdminCount <= 1) {
      return res.status(400).json({
        success: false,
        message: 'The last active administrator account cannot be deactivated.',
      })
    }
  }
}

    const user = await prisma.user.update({
      where: { id: userId },
      data: { isActive },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
      },
    })

    return res.status(200).json({
      success: true,
      message: `User account ${isActive ? 'activated' : 'deactivated'} successfully.`,
      user,
    })
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      })
    }

    console.error('Update user status error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to update user account status.',
    })
  }
}

module.exports = {
  getPlatformStats,
  getAllUsers,
  updateUserStatus,
}