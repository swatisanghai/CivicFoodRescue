
const jwt = require('jsonwebtoken')
const prisma = require('../config/prisma')

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. Please log in.',
      })
    }

    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: {
        id: true,
        role: true,
        isActive: true,
      },
    })

    if (!user || !user.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Your account is inactive. Please contact the administrator.',
      })
    }

    req.user = {
      id: user.id,
      role: user.role,
    }

    next()
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired authentication token.',
    })
  }
}

const authorizeDonor = (req, res, next) => {
  if (req.user.role !== 'donor') {
    return res.status(403).json({
      success: false,
      message: 'Only food donors can create donations.',
    })
  }

  next()
}

const authorizeRecipient = (req, res, next) => {
  if (req.user.role !== 'recipient') {
    return res.status(403).json({
      success: false,
      message: 'Only recipient organizations can access this resource.',
    })
  }

  next()
}

const authorizeAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Only administrators can access this resource.',
    })
  }

  next()
}

module.exports = {
  protect,
  authorizeDonor,
  authorizeRecipient,
  authorizeAdmin,
}
