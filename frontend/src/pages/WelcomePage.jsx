import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../lib/store.js'

const AVATARS = ['🦁','🐆','🦅','🦒','🐘','🌍','⭐','🔥']
const ETH = ['ሂ','ሳ','ብ','ቤ','ት','ቀ','መ','ር','ሂ','ሳ']

export default function WelcomePage() {
  const [name, setName]   = useState('')
  const [lang, setLang]   = useState('en')
  const [avatar, setAv]   = useState('🦁')
  const { setName:sn, setLang:sl, setAvatar:sa } = useStore()

  const start = () => {
    if (!name.trim()) return
    sn(name.trim()); sl(lang); sa(avatar)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative z-10">
      {ETH.map((c,i) => (
        <motion.div key={i} className="fixed font-eth text-5xl text-gold/8 pointer-events-none select-none"
          animate={{ y:[0,-18,0], opacity:[0.5,1,0.5] }}
          transition={{ duration:3+i*.4, repeat:Infinity, delay:i*.3 }}
          style={{ left:`${5+i*10}%`, top:`${10+Math.sin(i)*35}%` }}>{c}</motion.div>
      ))}
      <motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} transition={{duration:.5,type:'spring'}}
        className="w-full max-w-md bg-cream rounded-3xl border border-parch-dk shadow-2xl p-8 text-center relative z-10">
        <motion.div animate={{rotate:[0,8,-8,0]}} transition={{duration:4,repeat:Infinity}}
          className="w-20 h-20 rounded-full bg-gold mx-auto mb-3 flex items-center justify-center shadow-lg">
          <span className="font-eth text-4xl text-ink font-bold">ሂ</span>
        </motion.div>
        <div className="eth-stripe mx-auto w-32 mb-5"/>
        <h1 className="font-display text-3xl text-ink font-medium mb-1">Ye-Hisab Bét</h1>
        <p className="font-eth text-[13px] text-ink/40 mb-1">የሂሳብ ቤት — House of Numbers</p>
        <p className="text-[13px] text-ink/60 mb-6 leading-relaxed">
          Learn math with <span className="text-gold-dk font-medium">Qemer</span>, your AI tutor who actually has a personality and a sense of humor.
        </p>

        {/* Avatar */}
        <div className="mb-4">
          <div className="text-[11px] uppercase tracking-widest text-ink/40 mb-2">Pick your avatar</div>
          <div className="flex gap-2 justify-center flex-wrap">
            {AVATARS.map(a => (
              <button key={a} onClick={() => setAv(a)}
                className={`text-2xl w-10 h-10 rounded-xl border-2 transition-all active:scale-90
                  ${avatar===a ? 'border-gold bg-parch scale-110' : 'border-parch-dk hover:border-gold/40'}`}>
                {a}
              </button>
            ))}
          </div>
        </div>

        {/* Name */}
        <div className="text-left mb-3">
          <label className="block text-[11px] uppercase tracking-widest text-ink/40 mb-1.5">Your name / ስምህ</label>
          <input value={name} onChange={e=>setName(e.target.value)} onKeyDown={e=>e.key==='Enter'&&start()}
            placeholder="Enter your name…" autoFocus
            className="w-full px-4 py-3 rounded-xl border border-parch-dk bg-parch text-[15px] text-ink outline-none focus:border-gold transition-colors"/>
        </div>

        {/* Language */}
        <div className="text-left mb-6">
          <label className="block text-[11px] uppercase tracking-widest text-ink/40 mb-1.5">Language / ቋንቋ</label>
          <div className="grid grid-cols-3 gap-2">
            {[['en','English'],['am','አማርኛ'],['both','Both']].map(([v,l])=>(
              <button key={v} onClick={()=>setLang(v)}
                className={`py-2.5 rounded-xl border text-[13px] transition-all active:scale-95
                  ${lang===v?'bg-ink border-gold text-gold-lt font-medium':'border-parch-dk text-ink2 hover:border-gold/30'}`}>{l}</button>
            ))}
          </div>
        </div>

        <button onClick={start} disabled={!name.trim()}
          className="w-full py-3.5 bg-gold text-ink rounded-xl font-medium text-[15px] hover:bg-gold-dk disabled:opacity-40 active:scale-98 transition-all">
          Start Learning · ጀምር 🚀
        </button>
        <p className="text-[10px] text-ink/25 mt-4">$0 cost · Groq free API · No account needed</p>
      </motion.div>
    </div>
  )
}
