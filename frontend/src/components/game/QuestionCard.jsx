import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { ChevronRight } from 'lucide-react'
import { useStore } from '../../lib/store.js'
import { qemerHint, qemerError } from '../../lib/api.js'
import { triggerXPPop } from '../animations/XPPop.jsx'
import AnswerParticles from '../animations/AnswerParticles.jsx'
import ReactMarkdown from 'react-markdown'

const LETTERS = ['A','B','C','D']

export default function QuestionCard({ question, onNext, number, total }) {
  const { recordAnswer, currentTopic, fireToast } = useStore()
  const [selected, setSelected]   = useState(null)
  const [answered, setAnswered]   = useState(false)
  const [hint, setHint]           = useState('')
  const [hintLoad, setHintLoad]   = useState(false)
  const [particles, setParticles] = useState(null)
  const cardRef = useRef(null)

  useEffect(() => { setSelected(null); setAnswered(false); setHint(''); setParticles(null) }, [question?.id])

  if (!question) return null

  const isCorrect = answered && selected === question.correct
  const xpGained  = { Easy:10, Medium:20, Hard:35 }[question.diff] || 10

  const check = () => {
    if (selected === null || answered) return
    const correct = selected === question.correct
    setAnswered(true)
    recordAnswer(correct, currentTopic, correct ? xpGained : 0)

    if (correct) {
      const rect = cardRef.current?.getBoundingClientRect()
      confetti({
        particleCount:90, spread:70,
        colors:['#C8860A','#F0C060','#1A6B2A','#B22222'],
        origin:{
          x:(rect ? rect.left+rect.width/2 : window.innerWidth/2)/window.innerWidth,
          y:(rect ? rect.top+rect.height/2 : window.innerHeight/2)/window.innerHeight,
        }
      })
      triggerXPPop(xpGained)
      setParticles('correct')
    } else {
      setParticles('wrong')
      fetchError()
    }
  }

  const fetchHint = async () => {
    if (hintLoad || answered) return
    setHintLoad(true)
    try {
      const { hint: h } = await qemerHint(question.q, currentTopic, null, [])
      setHint(h)
    } catch { setHint('Think about what operation this problem needs. What information do you already have? 💡') }
    setHintLoad(false)
  }

  const fetchError = async () => {
    try {
      const { explanation } = await qemerError(question.q, question.choices[selected]||'?', question.choices[question.correct], currentTopic)
      setHint(explanation)
    } catch { setHint(question.exp || 'Review the solution steps carefully.') }
  }

  return (
    <div ref={cardRef} className="relative">
      <AnswerParticles type={particles} active={!!particles}/>

      <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}
        className="bg-cream rounded-2xl border border-parch-dk shadow-sm p-5 mb-4">

        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest text-ink/40">Q{number}/{total}</span>
            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full
              ${{Easy:'bg-eth-lt text-eth-dk',Medium:'bg-yellow-100 text-yellow-800',Hard:'bg-ethr-lt text-ethr-dk'}[question.diff]}`}>
              {question.diff}
            </span>
          </div>
          <span className="text-[11px] text-gold-dk font-medium bg-gold/10 px-2 py-0.5 rounded-full">+{xpGained} XP</span>
        </div>

        {/* Question */}
        <motion.div key={question.id} initial={{opacity:0,x:16}} animate={{opacity:1,x:0}} transition={{delay:.08}}>
          <p className="font-display text-[20px] text-ink leading-snug mb-1">{question.q}</p>
          {question.eth && <p className="font-eth text-[12px] text-ink/35 mb-4">{question.eth}</p>}
        </motion.div>

        {/* Choices */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
          {question.choices.map((c, i) => {
            const isSel   = selected === i
            const isRight = answered && i === question.correct
            const isWrong = answered && i === selected && i !== question.correct
            return (
              <motion.button key={i} onClick={() => !answered && setSelected(i)}
                disabled={answered}
                whileHover={!answered ? {scale:1.02} : {}}
                whileTap={!answered ? {scale:0.97} : {}}
                animate={isRight ? {scale:[1,1.04,1]} : isWrong ? {x:[0,-6,6,-4,4,0]} : {}}
                className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border-[1.5px] text-left text-[13px] transition-all
                  ${answered ? 'cursor-default' : 'cursor-pointer'}
                  ${isRight ? 'bg-eth-lt border-eth text-eth-dk font-medium' : ''}
                  ${isWrong ? 'bg-ethr-lt border-ethr text-ethr-dk' : ''}
                  ${isSel && !answered ? 'border-gold bg-parch' : ''}
                  ${!isSel && !isRight && !isWrong ? 'border-parch-dk hover:border-gold/50 bg-cream' : ''}
                `}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-medium flex-shrink-0
                  ${isRight ? 'bg-eth text-white' : isWrong ? 'bg-ethr text-white' : isSel ? 'bg-gold text-ink' : 'bg-parch-dk text-ink/50'}`}>
                  {LETTERS[i]}
                </span>
                <span>{c}</span>
                {isRight && <motion.span initial={{scale:0}} animate={{scale:1}} className="ml-auto text-eth">✓</motion.span>}
                {isWrong && <motion.span initial={{scale:0}} animate={{scale:1}} className="ml-auto text-ethr">✗</motion.span>}
              </motion.button>
            )
          })}
        </div>

        {/* Result */}
        <AnimatePresence>
          {answered && (
            <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}}
              className={`rounded-xl px-4 py-3 mb-4 text-[13px] leading-relaxed border
                ${isCorrect ? 'bg-eth-lt border-eth text-eth-dk' : 'bg-ethr-lt border-ethr text-ethr-dk'}`}>
              {isCorrect ? '✅ Correct! Gobez! — ' : '❌ Not quite — '}{question.exp}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Qemer hint */}
        <AnimatePresence>
          {hint && (
            <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}}
              className="bg-parch border border-gold/30 rounded-xl px-4 py-3 mb-4 text-[12.5px] leading-relaxed text-ink2 qemer-prose">
              <div className="flex items-center gap-2 mb-1.5 text-gold-dk font-medium text-[11px]">
                <span className="font-eth text-base">ቀ</span> Qemer says:
              </div>
              <ReactMarkdown>{hint}</ReactMarkdown>
              {hintLoad && <div className="flex gap-1 mt-1">{[0,1,2].map(i=><div key={i} className="w-1.5 h-1.5 bg-gold rounded-full animate-shimmer" style={{animationDelay:`${i*.2}s`}}/>)}</div>}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions */}
        <div className="flex gap-2 flex-wrap">
          {!answered && (
            <>
              <button onClick={check} disabled={selected===null}
                className="btn-gold text-[13px] disabled:opacity-40">Check Answer</button>
              <button onClick={fetchHint} disabled={hintLoad}
                className="btn-ink text-[13px] flex items-center gap-1.5">
                <span className="font-eth">ቀ</span>{hintLoad ? 'Thinking…' : 'Ask Qemer'}
              </button>
            </>
          )}
          {answered && (
            <button onClick={onNext} className="btn-gold text-[13px] flex items-center gap-1.5 animate-pop">
              Next <ChevronRight size={15}/>
            </button>
          )}
        </div>
      </motion.div>
    </div>
  )
}
