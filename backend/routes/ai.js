import { Router } from 'express'
import { body, validationResult } from 'express-validator'
import {
  getQemerResponse, streamQemerResponse,
  getHint, explainWrongAnswer, explainConcept, getGameComment,
} from '../services/qemer.js'

const router = Router()
const validate = (req, res, next) => {
  const e = validationResult(req)
  if (!e.isEmpty()) return res.status(400).json({ errors: e.array() })
  next()
}

// POST /api/ai/chat
router.post('/chat',
  [body('messages').isArray({ min:1, max:20 })],
  validate,
  async (req, res) => {
    try {
      const reply = await getQemerResponse(req.body.messages)
      res.json({ reply })
    } catch {
      res.status(500).json({ reply: "Ishi, I'm having a moment. Try again! 😅" })
    }
  }
)

// POST /api/ai/stream
router.post('/stream',
  [body('messages').isArray({ min:1, max:20 })],
  validate,
  async (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream')
    res.setHeader('Cache-Control', 'no-cache')
    res.setHeader('Connection', 'keep-alive')
    res.flushHeaders()
    try {
      await streamQemerResponse(
        req.body.messages,
        (chunk) => res.write(`data: ${JSON.stringify({ token: chunk })}\n\n`),
        () => { res.write(`data: ${JSON.stringify({ done: true })}\n\n`); res.end() }
      )
    } catch {
      res.write(`data: ${JSON.stringify({ error: true })}\n\n`)
      res.end()
    }
  }
)

// POST /api/ai/hint
router.post('/hint',
  [body('question').isString(), body('topic').isString()],
  validate,
  async (req, res) => {
    try {
      const { question, topic, studentAnswer, history } = req.body
      const hint = await getHint(question, topic, studentAnswer, history || [])
      res.json({ hint })
    } catch {
      res.status(500).json({ hint: "Hmm let me think... try breaking the problem into smaller parts first!" })
    }
  }
)

// POST /api/ai/explain-error
router.post('/explain-error',
  [body('question').isString(), body('wrong').isString(), body('correct').isString()],
  validate,
  async (req, res) => {
    try {
      const { question, wrong, correct, topic } = req.body
      const explanation = await explainWrongAnswer(question, wrong, correct, topic)
      res.json({ explanation })
    } catch {
      res.status(500).json({ explanation: "Don't worry — mistakes are how we learn! Let's try again together." })
    }
  }
)

// POST /api/ai/concept
router.post('/concept',
  [body('concept').isString()],
  validate,
  async (req, res) => {
    try {
      const { concept, name } = req.body
      const explanation = await explainConcept(concept, name)
      res.json({ explanation })
    } catch {
      res.status(500).json({ explanation: "Great concept to learn! Let me try explaining that again." })
    }
  }
)

// POST /api/ai/game-comment
router.post('/game-comment',
  [body('question').isString(), body('topic').isString()],
  validate,
  async (req, res) => {
    try {
      const { question, topic, correct } = req.body
      const comment = await getGameComment(correct, question, topic)
      res.json({ comment })
    } catch {
      res.status(500).json({ comment: correct ? "Gobez! Well done! 🌟" : "So close! Try again! 💪" })
    }
  }
)

export default router
