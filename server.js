import express from 'express'
import session from 'express-session'
import path from 'path'
import { fileURLToPath } from 'url'
import authRoutes from './routes/authRoutes.js'
import diceGameRoutes from './routes/diceGameRoutes.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.use(session({
  secret: 'duel-dungeon-secret-key',
  resave: false,
  saveUninitialized: true,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 // 1 day
  }
}))

app.use('/api/auth', authRoutes)
app.use('/api', diceGameRoutes)

app.use(express.static(path.join(__dirname, 'public')))

app.listen(PORT, () => {
  console.log(`Dungeon Dice Duel running on http://localhost:${PORT}`)
})