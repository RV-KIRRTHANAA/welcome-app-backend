const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const authMiddleware = require('../middleware/authMiddleware')
const User = require('../models/User')

const router = express.Router()

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body

    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return res.status(400).send('User already exists')
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = new User({
      name,
      email,
      password: hashedPassword,
    })

    await user.save()

    res.status(201).send('User registered successfully')
  } catch (error) {
    res.status(500).json({
      message: 'Registration failed',
      error: error.message,
    })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })

    if (!user) {
      return res.status(400).send('Invalid credentials')
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(400).send('Invalid credentials')
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      'secretkey',
      { expiresIn: '1h' },
    )

    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        name: user.name,
        email: user.email,
      },
    })
  } catch (error) {
    res.status(500).json({
      message: 'Login failed',
      error: error.message,
    })
  }
})

router.get('/profile', authMiddleware, (req, res) => {
  res.status(200).json({
    message: 'Protected route accessed',
    user: req.user,
  })
})

module.exports = router
