import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../lib/store.js'
import { fetchQuestions } from '../lib/api.js'
import QuestionCard from '../components/game/QuestionCard.jsx'
import EthiopianLoader from '../components/animations/EthiopianLoader.jsx'

const INFO = {
  fractions:     { label:'Fractions',      eth:'ክፍልፋዮች', desc:'Fractions, mixed numbers & operations' },
  multiplication:{ label:'Multiplication', eth:'ማባዛት',   desc:'Times tables, multi-digit & word problems' },
  geometry:      { label:'Geometry',       eth:'ጂኦሜትሪ', desc:'Shapes, areas, perimeters & angles' },
  algebra:       { label:'Algebra',        eth:'አልጀብራ', desc:'Variables, equations & expressions' },
  statistics:    { label:'Statistics',     eth:'ስታቲስቲክስ',desc:'Mean, median, mode & probability' },
}

export default function LearnPage() {
  const { currentTopic, correct, streak, recordAnswer } = useStore()
  const [questions, setQs] = useState([])
  const [qIdx, setQIdx]    = useState(0)
  const [loading, setLoad] = useState(true)
  const [error, setErr]    = useState('')
  const [answered, setAns] = useState(false)

  const topic = INFO[currentTopic] || INFO.fractions

  useEffect(() => { load() }, [currentTopic])

  async function load() {
    setLoad(true); setErr(''); setQIdx(0); setAns(false)
    try {
      const d = await fetchQuestions(currentTopic, 10)
      setQs(d.questions)
    } catch { setErr('Backend not reachable. Make sure it is running on port 3001.') }
    setLoad(false)
  }

  function next() { setQIdx(i => (i+1)%questions.length); setAns(false) }

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      {/* Hero */}
      <div className="bg-ink rounded-2xl p-5 mb-5 border border-gold/30 relative overflow-hidden">
        <div className="absolute right-5 top-1/2 -translate-y-1/2 font-eth text-[90px] text-gold/5 pointer-events-none leading-none">✝</div>
        <div className="text-[10px] text-gold uppercase tracking-widest mb-2">{topic.label} · {topic.eth}</div>
        <h1 className="font-display text-[22px] text-parch font-medium mb-1">{topic.desc}</h1>
        <div className="flex items-center gap-4">
          <div className="eth-stripe flex-1 opacity-50"/>
          <span className="text-[11px] text-parch/40 flex-shrink-0">🔥 {streak} streak · ✅ {correct} correct</span>
        </div>
      </div>

      {/* Progress */}
      {questions.length > 0 && (
        <div className="mb-4 flex items-center gap-2">
          <div className="flex-1 h-2 bg-parch-dk rounded-full overflow-hidden">
            <motion.div className="h-full bg-gold rounded-full" animate={{width:`${((qIdx+1)/questions.length)*100}%`}} transition={{duration:.4}}/>
          </div>
          <span className="text-[10px] text-ink/40 flex-shrink-0">{qIdx+1}/{questions.length}</span>
        </div>
      )}

      {loading && <EthiopianLoader text="Loading questions…"/>}
      {error && (
        <div className="bg-ethr-lt border border-ethr rounded-xl p-4 text-ethr-dk text-[13px]">
          ⚠️ {error}
          <button onClick={load} className="ml-3 underline">Retry</button>
        </div>
      )}
      {!loading && !error && questions[qIdx] && (
        <QuestionCard question={questions[qIdx]} onNext={next} number={qIdx+1} total={questions.length}/>
      )}
      {!loading && !error && qIdx === questions.length-1 && answered && (
        <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}
          className="mt-4 bg-eth-lt border border-eth rounded-2xl p-5 text-center">
          <div className="text-3xl mb-2">🎉</div>
          <h3 className="font-display text-xl text-eth-dk font-medium mb-1">Set Complete! Gobez!</h3>
          <p className="text-[13px] text-eth-dk/70 mb-4">Start a new round?</p>
          <button onClick={load} className="btn-eth">New Round · እንደገና 🔄</button>
        </motion.div>
      )}
    </div>
  )
}
