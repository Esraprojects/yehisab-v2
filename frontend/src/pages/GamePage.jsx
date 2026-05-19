import React, { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { useStore } from '../lib/store.js'
import { fetchGameQuestions, qemerGame } from '../lib/api.js'
import { triggerXPPop } from '../components/animations/XPPop.jsx'
import EthiopianLoader from '../components/animations/EthiopianLoader.jsx'

/* ── Ethiopian-themed games ─────────────────────────────────────── */
const GAMES = [
  { id:'merkato', name:'Merkato Market', eth:'መርካቶ ገበያ', icon:'🏪', desc:'Answer fast to sell your goods before the customer leaves!', color:'#C8860A', bg:'from-amber-900/40 to-yellow-900/20' },
  { id:'nile',    name:'Blue Nile Race',  eth:'አባይ ወንዝ',  icon:'🌊', desc:'Beat the current — answer correctly to keep paddling upstream!', color:'#1A6B2A', bg:'from-green-900/40 to-teal-900/20' },
  { id:'aksum',   name:'Aksum Builder',   eth:'አክሱም ሰሪ',  icon:'🏛', desc:'Build the Obelisk by stacking correct answers!', color:'#8B3A0F', bg:'from-amber-950/60 to-orange-900/20' },
]

/* ── Timer bar component ─────────────────────────────────────────── */
function TimerBar({ seconds, max, color }) {
  const pct = (seconds / max) * 100
  return (
    <div className="w-full h-3 bg-ink/20 rounded-full overflow-hidden">
      <motion.div className="h-full rounded-full transition-none"
        style={{ width:`${pct}%`, background: pct > 50 ? color : pct > 25 ? '#F0C060' : '#B22222' }}
        animate={{ width:`${pct}%` }} transition={{ duration:0.1 }}/>
    </div>
  )
}

/* ── Score splash ────────────────────────────────────────────────── */
function ScoreSplash({ text, correct }) {
  return (
    <motion.div initial={{scale:0,opacity:1}} animate={{scale:1.4,opacity:0,y:-40}}
      transition={{duration:0.8}} exit={{}}
      className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[9999] pointer-events-none
        font-display text-4xl font-bold ${correct ? 'text-gold neon-gold' : 'text-ethr'}`}>
      {text}
    </motion.div>
  )
}

/* ── Aksum Obelisk SVG (built block by block) ───────────────────── */
function AksumObelisk({ blocks, maxBlocks }) {
  const filled = Array.from({ length: maxBlocks }, (_, i) => i < blocks)
  return (
    <div className="flex flex-col items-center gap-1 py-4">
      {/* Tip */}
      <motion.div animate={{ opacity: blocks === maxBlocks ? 1 : 0.2 }} className="w-0 h-0"
        style={{ borderLeft:'16px solid transparent', borderRight:'16px solid transparent', borderBottom:'24px solid #C8860A' }}/>
      {/* Blocks from top */}
      {filled.slice().reverse().map((f, i) => (
        <motion.div key={i}
          initial={{ scaleX:0, opacity:0 }} animate={{ scaleX: f?1:0.3, opacity: f?1:0.15 }}
          transition={{ type:'spring', stiffness:300, delay: f ? 0.05*i : 0 }}
          className="rounded-sm border"
          style={{
            width: `${40 + i*12}px`, height:'14px',
            background: f ? `hsl(${30+i*5},80%,${40+i*3}%)` : '#3D2B10',
            borderColor: f ? '#F0C060' : '#3D2B10',
          }}/>
      ))}
      {/* Base */}
      <div className="w-32 h-4 bg-ink2 rounded-sm border border-gold/20"/>
      <div className="text-[11px] text-ink/40 mt-1 font-eth">አክሱም ሐውልት</div>
    </div>
  )
}

/* ── Boat SVG for Nile race ─────────────────────────────────────── */
function NileBoat({ progress }) {
  return (
    <div className="relative w-full h-20 overflow-hidden rounded-xl bg-gradient-to-r from-blue-900/60 to-teal-900/40 border border-teal-700/30">
      {/* Water animation */}
      <div className="absolute inset-0 flex items-end">
        {Array.from({length:12},(_,i)=>(
          <motion.div key={i} className="flex-1 bg-blue-500/20 rounded-full"
            animate={{ height: [6,12,6] }}
            transition={{ duration:1.5, repeat:Infinity, delay:i*0.12, ease:'easeInOut' }}
            style={{ margin:'0 1px', alignSelf:'flex-end' }}/>
        ))}
      </div>
      {/* Boat */}
      <motion.div className="absolute top-3" animate={{ left:`${Math.min(progress,88)}%` }} transition={{ type:'spring', stiffness:100 }}>
        <div className="relative">
          <div className="text-2xl">⛵</div>
          <motion.div animate={{ rotate:[-5,5,-5] }} transition={{ duration:1.2, repeat:Infinity }} className="absolute -top-5 left-2 text-xs text-yellow-300">~</motion.div>
        </div>
      </motion.div>
      {/* Finish flag */}
      <div className="absolute right-2 top-2 text-lg">🏁</div>
    </div>
  )
}

/* ── Market stall for Merkato game ──────────────────────────────── */
function MarketStall({ goods, sold }) {
  const items = ['🌾','☕','🧄','🥑','🌽','🍋']
  return (
    <div className="flex items-center gap-1.5 flex-wrap py-2">
      {items.slice(0, goods).map((item, i) => (
        <motion.span key={i} animate={i < sold ? { scale:0, opacity:0 } : { scale:1, opacity:1 }}
          transition={{ type:'spring' }} className="text-xl">
          {item}
        </motion.span>
      ))}
      {sold > 0 && <span className="text-[11px] text-eth ml-1">+{sold} sold!</span>}
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════
   MAIN GAME PAGE
═══════════════════════════════════════════════════════════════════ */
export default function GamePage() {
  const { currentTopic, recordGame, fireToast } = useStore()

  const [phase, setPhase]       = useState('select')   // select | playing | result
  const [activeGame, setGame]   = useState(null)
  const [questions, setQuestions] = useState([])
  const [qIdx, setQIdx]         = useState(0)
  const [selected, setSelected] = useState(null)
  const [answered, setAnswered] = useState(false)
  const [timeLeft, setTimeLeft] = useState(20)
  const [score, setScore]       = useState(0)
  const [combo, setCombo]       = useState(0)
  const [correct, setCorrect]   = useState(0)
  const [splash, setSplash]     = useState(null)
  const [qComment, setQComment] = useState('')
  const [loading, setLoading]   = useState(false)
  const timerRef = useRef(null)
  const TIME_LIMIT = 20

  /* Start a game */
  const startGame = async (game) => {
    setLoading(true)
    try {
      const data = await fetchGameQuestions(currentTopic)
      setQuestions(data.questions.slice(0, 8))
      setGame(game); setPhase('playing'); setQIdx(0); setScore(0); setCombo(0); setCorrect(0)
      setSelected(null); setAnswered(false); setTimeLeft(TIME_LIMIT); setQComment('')
    } catch { fireToast({ icon:'⚠️', title:'Could not load questions', sub:'Is the backend running?' }) }
    setLoading(false)
  }

  /* Timer */
  useEffect(() => {
    if (phase !== 'playing' || answered) return
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { handleAnswer(null); return 0 }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [phase, answered, qIdx])

  /* Handle answer selection */
  const handleAnswer = useCallback(async (choiceIdx) => {
    if (answered) return
    clearInterval(timerRef.current)
    setSelected(choiceIdx); setAnswered(true)

    const q = questions[qIdx]
    const isCorrect = choiceIdx !== null && choiceIdx === q.correct
    const timeBonus = Math.floor(timeLeft * 0.5)
    const comboBonus = isCorrect ? combo * 5 : 0
    const gained = isCorrect ? (10 + timeBonus + comboBonus) : 0

    if (isCorrect) {
      setScore(s => s + gained); setCombo(c => c + 1); setCorrect(c => c + 1)
      setSplash(`+${gained}${combo > 1 ? ` 🔥×${combo}` : ''}`)
      if (combo >= 2) confetti({ particleCount:30, spread:50, colors:['#C8860A','#F0C060'], origin:{y:0.6} })
    } else {
      setCombo(0)
      setSplash(choiceIdx === null ? '⏰ Time!' : '✗ Wrong')
    }
    setTimeout(() => setSplash(null), 800)

    // Qemer game comment (async, don't block)
    qemerGame(q.q, currentTopic, isCorrect).then(r => setQComment(r.comment)).catch(()=>{})

    setTimeout(() => {
      if (qIdx + 1 >= questions.length) { endGame(isCorrect ? score + gained : score, isCorrect ? correct + 1 : correct) }
      else { setQIdx(i => i+1); setSelected(null); setAnswered(false); setTimeLeft(TIME_LIMIT); setQComment('') }
    }, 1600)
  }, [answered, questions, qIdx, timeLeft, combo, score, correct, currentTopic])

  const endGame = (finalScore, finalCorrect) => {
    const won = finalCorrect >= Math.ceil(questions.length * 0.6) // 60% to win
    recordGame(won, finalScore)
    if (won) confetti({ particleCount:150, spread:90, colors:['#C8860A','#F0C060','#1A6B2A','#B22222'] })
    setScore(finalScore); setCorrect(finalCorrect); setPhase('result')
  }

  const q = questions[qIdx]
  const LETTERS = ['A','B','C','D']

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">

      {/* ── GAME SELECTION ─────────────────────────────────────── */}
      {phase === 'select' && (
        <>
          <div className="bg-ink rounded-2xl p-5 mb-5 border border-gold/30 relative overflow-hidden">
            <div className="absolute right-4 top-0 font-eth text-[80px] text-gold/5 pointer-events-none leading-none">ቀ</div>
            <div className="eth-stripe mb-4"/>
            <div className="text-[10px] text-gold uppercase tracking-widest mb-2">Game Mode / ጨዋታ</div>
            <h1 className="font-display text-2xl text-parch font-medium">Ethiopian Math Games</h1>
            <p className="text-[13px] text-parch/50 mt-1">Learn through play · <span className="font-eth">ጨዋታ ብሎ ተማር</span></p>
          </div>

          <div className="grid gap-4 mb-4">
            {GAMES.map(game => (
              <motion.button key={game.id}
                onClick={() => startGame(game)}
                disabled={loading}
                whileHover={{ scale:1.02, y:-2 }} whileTap={{ scale:0.98 }}
                className={`w-full bg-gradient-to-br ${game.bg} bg-ink border border-gold/20 rounded-2xl p-5 text-left hover:border-gold/50 transition-all cursor-pointer disabled:opacity-50 group`}>
                <div className="flex items-start gap-4">
                  <motion.span animate={{ rotate:[0,10,-10,0] }} transition={{ duration:2, repeat:Infinity }}
                    className="text-4xl">{game.icon}</motion.span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-display text-[18px] text-parch font-medium">{game.name}</h3>
                      <span className="font-eth text-[12px] text-parch/40">{game.eth}</span>
                    </div>
                    <p className="text-[13px] text-parch/60 leading-relaxed">{game.desc}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <span className="text-[11px] bg-gold/20 text-gold-lt px-2 py-0.5 rounded-full">8 questions</span>
                      <span className="text-[11px] bg-gold/20 text-gold-lt px-2 py-0.5 rounded-full capitalize">{currentTopic}</span>
                      <span className="text-[11px] text-parch/40 ml-auto group-hover:text-gold transition-colors">Play →</span>
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {loading && <EthiopianLoader text="Loading game…"/>}

          <div className="bg-cream border border-parch-dk rounded-2xl p-4 text-[12px] text-ink/50 leading-relaxed">
            💡 <strong className="text-ink/70">How scoring works:</strong> Correct answer = 10 pts + time bonus + combo multiplier.
            Answer 5 in a row for combo points! Win by getting 60%+ correct.
          </div>
        </>
      )}

      {/* ── PLAYING ──────────────────────────────────────────────── */}
      {phase === 'playing' && q && (
        <>
          {/* Game header */}
          <div className={`bg-gradient-to-br ${activeGame?.bg} bg-ink rounded-2xl p-4 mb-4 border border-gold/30`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{activeGame?.icon}</span>
                <span className="font-display text-[15px] text-parch font-medium">{activeGame?.name}</span>
              </div>
              <div className="flex items-center gap-3">
                {combo > 1 && (
                  <motion.div animate={{ scale:[1,1.2,1] }} transition={{ repeat:Infinity, duration:0.8 }}
                    className="text-[12px] font-bold text-gold bg-gold/20 px-2 py-0.5 rounded-full animate-glow">
                    🔥×{combo}
                  </motion.div>
                )}
                <div className="text-[13px] font-bold text-gold-lt">⭐ {score}</div>
                <div className="text-[12px] text-parch/50">{qIdx+1}/{questions.length}</div>
              </div>
            </div>

            {/* Game visuals */}
            {activeGame?.id === 'aksum' && <AksumObelisk blocks={correct} maxBlocks={questions.length}/>}
            {activeGame?.id === 'nile'  && <NileBoat progress={(qIdx/questions.length)*100}/>}
            {activeGame?.id === 'merkato' && <MarketStall goods={questions.length} sold={correct}/>}

            {/* Timer */}
            <div className="mt-3">
              <div className="flex justify-between text-[10px] text-parch/40 mb-1">
                <span>Time</span>
                <motion.span animate={{ color: timeLeft <= 5 ? '#B22222' : '#F0C060' }}
                  className="font-mono font-bold">{timeLeft}s</motion.span>
              </div>
              <TimerBar seconds={timeLeft} max={TIME_LIMIT} color={activeGame?.color || '#C8860A'}/>
            </div>
          </div>

          {/* Question */}
          <div className="bg-cream rounded-2xl border border-parch-dk shadow-sm p-5 mb-4 relative">
            <AnimatePresence>{splash && <ScoreSplash text={splash} correct={!splash.includes('✗')&&!splash.includes('⏰')}/>}</AnimatePresence>

            <p className="font-display text-[20px] text-ink leading-snug mb-1">{q.q}</p>
            {q.eth && <p className="font-eth text-[12px] text-ink/30 mb-4">{q.eth}</p>}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
              {q.choices.map((c, i) => {
                const isSel   = selected === i
                const isRight = answered && i === q.correct
                const isWrong = answered && i === selected && i !== q.correct
                return (
                  <motion.button key={i} onClick={() => handleAnswer(i)}
                    disabled={answered} whileHover={!answered?{scale:1.03}:{}} whileTap={!answered?{scale:0.96}:{}}
                    animate={isRight?{scale:[1,1.06,1]}:isWrong?{x:[0,-6,6,-4,0]}:{}}
                    className={`flex items-center gap-2.5 px-4 py-3.5 rounded-xl border-[1.5px] text-left text-[13px] font-medium transition-all
                      ${answered?'cursor-default':'cursor-pointer'}
                      ${isRight?'bg-eth-lt border-eth text-eth-dk':''}
                      ${isWrong?'bg-ethr-lt border-ethr text-ethr-dk':''}
                      ${isSel&&!answered?'border-gold bg-parch':''}
                      ${!isSel&&!isRight&&!isWrong?'border-parch-dk hover:border-gold/60 hover:bg-parch/50 bg-cream':''}
                    `}>
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold flex-shrink-0
                      ${isRight?'bg-eth text-white':isWrong?'bg-ethr text-white':isSel?'bg-gold text-ink':'bg-parch-dk text-ink/50'}`}>
                      {LETTERS[i]}
                    </span>
                    {c}
                    {isRight && <span className="ml-auto text-eth text-lg">✓</span>}
                    {isWrong && <span className="ml-auto text-ethr text-lg">✗</span>}
                  </motion.button>
                )
              })}
            </div>

            {/* Qemer comment */}
            <AnimatePresence>
              {qComment && answered && (
                <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}}
                  className="bg-parch border border-gold/30 rounded-xl px-3 py-2.5 text-[12px] text-ink2 flex gap-2 items-start">
                  <span className="font-eth text-base text-gold-dk flex-shrink-0">ቀ</span>
                  <span className="italic">{qComment}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button onClick={() => { clearInterval(timerRef.current); setPhase('select') }}
            className="text-[12px] text-ink/40 hover:text-ink transition-colors underline">
            ← Quit game
          </button>
        </>
      )}

      {/* ── RESULT SCREEN ─────────────────────────────────────────── */}
      {phase === 'result' && (
        <motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} transition={{type:'spring'}}>
          <div className="bg-ink rounded-2xl p-8 mb-4 border border-gold/30 text-center relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
              {Array.from({length:12},(_,i)=>(
                <motion.div key={i} className="absolute w-1 h-1 rounded-full bg-gold"
                  animate={{ x:[0,(Math.random()-.5)*200], y:[0,(Math.random()-.5)*200], opacity:[1,0] }}
                  transition={{ duration:1.5, delay:i*0.1, ease:'easeOut' }}
                  style={{ left:'50%', top:'40%' }}/>
              ))}
            </div>

            <motion.div animate={{ rotate:[0,10,-10,0], scale:[1,1.1,1] }} transition={{ duration:1, repeat:3 }}
              className="text-6xl mb-4 block">
              {correct >= Math.ceil(questions.length*0.6) ? '🏆' : '💪'}
            </motion.div>

            <h2 className="font-display text-3xl text-parch font-medium mb-1">
              {correct >= Math.ceil(questions.length*0.6) ? 'Gobez! You Won!' : 'Betam tiru! Keep Going!'}
            </h2>
            <p className="font-eth text-[14px] text-parch/40 mb-6">
              {correct >= Math.ceil(questions.length*0.6) ? 'ተሸናፊ ነህ! ★' : 'እንደገና ሞክር!'}
            </p>

            <div className="eth-stripe mb-6"/>

            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                ['⭐', score, 'Score'],
                ['✅', correct, `/ ${questions.length} Correct`],
                ['🎯', Math.round((correct/questions.length)*100)+'%', 'Accuracy'],
              ].map(([ic,v,l]) => (
                <div key={l} className="bg-gold/10 border border-gold/20 rounded-xl py-3 px-2">
                  <div className="text-xl mb-1">{ic}</div>
                  <div className="font-display text-2xl text-gold font-bold">{v}</div>
                  <div className="text-[10px] text-parch/40 mt-0.5">{l}</div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 justify-center flex-wrap">
              <button onClick={() => startGame(activeGame)} className="btn-gold">Play Again 🔄</button>
              <button onClick={() => setPhase('select')} className="btn-outline text-parch/70 border-parch/20 hover:border-gold/30">Choose Game</button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
