import { Router } from 'express'
const router = Router()
const store = new Map()

function get(id) {
  if (!store.has(id)) store.set(id, {
    xp:0, level:1, correct:0, wrong:0, streak:0, bestStreak:0,
    topicMastery:{ fractions:0, multiplication:0, geometry:0, algebra:0, statistics:0 },
    badges:[], gamesPlayed:0, gameWins:0, history:[], createdAt:Date.now()
  })
  return store.get(id)
}

router.get('/:id', (req, res) => res.json(get(req.params.id)))

router.post('/:id/answer', (req, res) => {
  const p = get(req.params.id)
  const { correct, topic, xpGained } = req.body
  if (correct) { p.correct++; p.xp += xpGained||10; p.streak++; if(p.streak>p.bestStreak)p.bestStreak=p.streak }
  else { p.wrong++; p.streak=0 }
  p.level = Math.floor(p.xp/200)+1
  if (topic) p.topicMastery[topic] = Math.min(100,Math.max(0,(p.topicMastery[topic]||0)+(correct?5:-2)))
  p.history.push({ correct, topic, xpGained:xpGained||0, ts:Date.now() })
  res.json(p)
})

router.post('/:id/game', (req, res) => {
  const p = get(req.params.id)
  const { won, score } = req.body
  p.gamesPlayed++
  if (won) { p.gameWins++; p.xp += score||50; p.level=Math.floor(p.xp/200)+1 }
  res.json(p)
})

export default router
