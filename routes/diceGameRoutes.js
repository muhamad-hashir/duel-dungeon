import express from 'express'
import { heroes } from '../data/heroes.js'
import { createDiceGameEngine } from '../domain/diceGameEngine.js'

const router = express.Router()

// One engine instance per session, so simultaneous players don't collide
const engines = new Map()

function getEngine(req) {
  const sessionId = req.session.id
  if (!engines.has(sessionId)) {
    engines.set(sessionId, createDiceGameEngine(heroes))
  }
  return engines.get(sessionId)
}

router.get('/heroes', (req, res) => {
  res.json({ heroes })
})

router.post('/battle/start', (req, res) => {
  const { heroId } = req.body
  const engine = getEngine(req)

  const result = engine.startBattle(heroId)
  if (result.error) {
    return res.status(400).json({ message: result.error })
  }

  res.json(result)
})

router.post('/battle/round', (req, res) => {
  const engine = getEngine(req)

  const result = engine.playRound()
  if (result.error) {
    return res.status(400).json({ message: result.error })
  }

  res.json(result)
})

router.post('/battle/reset', (req, res) => {
  const engine = getEngine(req)
  engine.resetBattle()
  res.json({ message: 'Dungeon reset. Choose your hero.' })
})

export default router