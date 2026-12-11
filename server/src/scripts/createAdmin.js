const readline = require('readline')
const bcrypt = require('bcrypt')
const prisma = require('../config/prisma')

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
})

const askQuestion = (question) => {
  return new Promise((resolve) => {
    rl.question(question, resolve)
  })
}

const createAdmin = async () => {
  try {
    console.log('\n--- CivicFoodRescue Admin Setup ---\n')

    const name = await askQuestion('Enter admin name: ')
    const email = await askQuestion('Enter admin email: ')
    const password = await askQuestion('Enter admin password: ')

    if (!name.trim() || !email.trim() || !password) {
      console.log('All fields are required.')
      return
    }

    if (password.length < 8) {
      console.log('Password must be at least 8 characters.')
      return
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: email.trim().toLowerCase() },
    })

    if (existingUser) {
      console.log('A user with this email already exists.')
      return
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    await prisma.user.create({
      data: {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password: hashedPassword,
        role: 'admin',
      },
    })

    console.log('\nAdmin account created successfully!')
  } catch (error) {
    console.error('Admin creation failed:', error.message)
  } finally {
    rl.close()
    await prisma.$disconnect()
  }
}

createAdmin()