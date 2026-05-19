import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import { Send, X } from 'lucide-react'
import { useStore } from '../../lib/store.js'
import { streamQemer } from '../../lib/api.js'

const QUICK = [
  '💡 Give me a hint',
  '📖 Explain step by step',
  '🌍 Ethiopian example please',
  '😅 I\'m confused, help!',
  '🎯 What topic should I practice?',
  '😄 Tell me a math joke',
]

export default function QemerPanel({ onClose }) {
  const [msgs, setMsgs]     = useState([{
    role:'assistant',
    content:`Selam! 👋 I'm **Qemer** (ቀመር — "formula" in Amharic)!\n\nI'm your AI math tutor with a personality — I'll guide you, joke with you, and make sure you actually *understand* the math, not just memorize it.\n\nWhat are you working on today? ✨`,
  }])
  const [input, setInput]   = useState('')
  const [loading, setLoading] = useState(false)
  const [stream, setStream]  = useState('')
  const bottomRef = useRef(null)
  const { currentTopic, name } = useStore()

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:'smooth' }) }, [msgs, stream])

  const send = async (text) => {
    const msg = (text || input).trim()
    if (!msg || loading) return
    setInput('')
    const userMsg = { role:'user', content:msg }
    const history = [...msgs, userMsg].slice(-12)
    setMsgs(h => [...h, userMsg])
    setLoading(true); setStream('')

    // Inject context
    const withContext = [
      { role:'user', content:`[Context: student name="${name}", current topic="${currentTopic}"]` },
      ...history,
    ]

    let full = ''
    streamQemer(
      withContext,
      (token) => { full += token; setStream(full) },
      () => { setMsgs(h => [...h, { role:'assistant', content:full }]); setStream(''); setLoading(false) },
      (err)  => { setMsgs(h => [...h, { role:'assistant', content:`⚠️ ${err}\n\nMake sure the backend is running and your Groq API key is set in \`backend/.env\`` }]); setStream(''); setLoading(false) }
    )
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="bg-ink px-4 py-3 flex items-center gap-3 border-b border-gold/30 flex-shrink-0">
        <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center font-eth text-ink text-lg font-bold flex-shrink-0 animate-float">ቀ</div>
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-medium text-gold-lt">Qemer · ቀመር</div>
          <div className="text-[10px] text-parch/40">Groq LLaMA · Free · Sarcasm included</div>
        </div>
        <button onClick={onClose} className="text-parch/40 hover:text-parch transition-colors p-1 rounded-lg hover:bg-white/5 active:scale-90"><X size={16}/></button>
      </div>

      {/* Topic context */}
      <div className="bg-gold/10 border-b border-gold/20 px-4 py-1.5 text-[10px] text-gold-dk flex-shrink-0">
        📌 Topic: <span className="font-medium capitalize">{currentTopic}</span> · Ask anything!
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2.5">
        <AnimatePresence initial={false}>
          {msgs.map((m, i) => (
            <motion.div key={i} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}
              className={`flex gap-2 ${m.role==='user' ? 'flex-row-reverse' : ''}`}>
              {m.role==='assistant' && (
                <div className="w-6 h-6 rounded-full bg-gold flex items-center justify-center font-eth text-ink text-xs font-bold flex-shrink-0 mt-0.5">ቀ</div>
              )}
              <div className={`max-w-[88%] px-3 py-2 rounded-2xl text-[12.5px] leading-relaxed
                ${m.role==='user'
                  ? 'bg-ink text-parch rounded-tr-sm'
                  : 'bg-cream border border-parch-dk text-ink2 rounded-tl-sm qemer-prose'}`}>
                <ReactMarkdown>{m.content}</ReactMarkdown>
              </div>
            </motion.div>
          ))}
          {stream && (
            <motion.div key="streaming" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className="flex gap-2">
              <div className="w-6 h-6 rounded-full bg-gold flex items-center justify-center font-eth text-ink text-xs font-bold flex-shrink-0 mt-0.5 animate-shimmer">ቀ</div>
              <div className="max-w-[88%] px-3 py-2 rounded-2xl rounded-tl-sm text-[12.5px] leading-relaxed bg-cream border border-parch-dk text-ink2 qemer-prose">
                <ReactMarkdown>{stream}</ReactMarkdown>
                <span className="inline-block w-1 h-3.5 bg-gold animate-shimmer ml-0.5 align-middle rounded-sm"/>
              </div>
            </motion.div>
          )}
          {loading && !stream && (
            <motion.div key="dots" initial={{opacity:0}} animate={{opacity:1}} className="flex gap-2">
              <div className="w-6 h-6 rounded-full bg-gold flex items-center justify-center font-eth text-ink text-xs flex-shrink-0">ቀ</div>
              <div className="px-3 py-2.5 bg-cream border border-parch-dk rounded-2xl rounded-tl-sm flex gap-1 items-center">
                {[0,1,2].map(i=><div key={i} className="w-1.5 h-1.5 bg-gold rounded-full animate-shimmer" style={{animationDelay:`${i*.2}s`}}/>)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={bottomRef}/>
      </div>

      {/* Quick prompts */}
      <div className="px-3 pb-2 flex gap-1 flex-wrap flex-shrink-0">
        {QUICK.map(p => (
          <button key={p} onClick={() => send(p)}
            className="text-[10px] px-2 py-0.5 rounded-full border border-gold/30 text-gold-dk hover:bg-gold/10 active:scale-95 transition-all">
            {p}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="p-3 border-t border-parch-dk flex gap-2 flex-shrink-0">
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&!e.shiftKey&&send()}
          placeholder="Ask Qemer… / ቀመርን ጠይቅ…"
          className="flex-1 px-3 py-2 rounded-xl border border-parch-dk bg-cream text-[12.5px] text-ink outline-none focus:border-gold transition-colors"/>
        <button onClick={()=>send()} disabled={loading||!input.trim()}
          className="w-8 h-8 rounded-xl bg-gold text-ink flex items-center justify-center hover:bg-gold-dk disabled:opacity-40 active:scale-90 transition-all flex-shrink-0">
          <Send size={13}/>
        </button>
      </div>
    </div>
  )
}
