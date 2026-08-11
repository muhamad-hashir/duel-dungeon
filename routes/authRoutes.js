import express from 'express'
import bcrypt from 'bcrypt'

const router = express.Router()

// In-memory user store — resets when the server restarts
const users = []
let nextUserId = 1

// Register
router.post('/register', async (req, res) => {
  const { name, username, password } = req.body

  if (!name || !username || !password) {
    return res.status(400).json({ error: 'Name, username, and password are required.' })
  }

  const existingUser = users.find((u) => u.username === username)
  if (existingUser) {
    return res.status(409).json({ error: 'Username already taken.' })
  }

  const passwordHash = await bcrypt.hash(password, 10)

  const newUser = {
    id: nextUserId++,
    name,
    username,
    passwordHash
  }
  users.push(newUser)

  req.session.userId = newUser.id
  res.status(201).json({ id: newUser.id, name: newUser.name, username: newUser.username })
})

// Login
router.post('/login', async (req, res) => {
  const { username, password } = req.body

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' })
  }

  const user = users.find((u) => u.username === username)
  if (!user) {
    return res.status(401).json({ error: 'Invalid username or password.' })
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash)
  if (!passwordMatches) {
    return res.status(401).json({ error: 'Invalid username or password.' })
  }

  req.session.userId = user.id
  res.json({ id: user.id, name: user.name, username: user.username })
})

// Logout
router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid')
    res.status(200).json({ message: 'Logged out.' })
  })
})

// Check current session 
router.get('/me', (req, res) => {
  const user = users.find((u) => u.id === req.session.userId)

  if (!user) {
    return res.json({ isLoggedIn: false })
  }

  res.json({ isLoggedIn: true, name: user.name, username: user.username })
})

export default router