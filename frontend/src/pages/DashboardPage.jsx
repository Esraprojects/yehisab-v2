import React from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../lib/store.js'
import MasteryRing from '../components/animations/MasteryRing.jsx'

const COLORS = { fractions:'#C8860A', multiplication:'#1A6B2A', geometry:'#378ADD', algebra:'#7F77DD', statistics:'#B22222' }
const BADGES = { streak5:{icon:'🔥',label:'5-Streak Master'}, correct10:{icon:'🌟',label:'10 Correct'}, correct25:{icon:'🏅',label:'25 Correct'} }

export default function DashboardPage() {
  const { xp, level, streak, bestStreak, correct, wrong, topicMastery, badges, name, avatar, gamesPlayed, gameWins } = useStore()
  const acc = correct+wrong > 0 ? Math.round(correct/(correct+wrong)*100) : 0

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <div className="bg-ink rounded-2xl p-5 mb-5 border border-gold/30 relative overflow-hidden">
        <div className="absolute right-4 top-0 font-eth text-[80px] text-gold/5 pointer-events-none leading-none">ቀ</div>
        <div className="eth-stripe mb-4"/>
        <div className="flex items-center gap-3">
          <span className="text-4xl">{avatar}</span>
          <div>
            <div className="text-[10px] text-gold uppercase tracking-widest mb-1">Progress · እድገት</div>
            <h1 className="font-display text-2xl text-parch font-medium">{name}'s Journey</h1>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {[
          { label:'Total XP', value:xp, icon:'⭐', sub:`Lv${level} · ${level*200-xp} to next` },
          { label:'Correct',  value:correct, icon:'✅', sub:`${acc}% accuracy` },
          { label:'Streak',   value:streak,  icon:'🔥', sub:`Best: ${bestStreak}` },
          { label:'Games Won',value:gameWins, icon:'🎮', sub:`${gamesPlayed} played` },
        ].map(({ label, value, icon, sub },i) => (
          <motion.div key={label} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:i*.08}}
            className="bg-cream border border-parch-dk rounded-2xl p-4">
            <div className="text-2xl mb-2">{icon}</div>
            <div className="font-display text-3xl font-bold text-gold-dk leading-none count-up">{value}</div>
            <div className="text-[11px] text-ink/50 mt-1">{label}</div>
            <div className="text-[10px] text-eth mt-0.5">{sub}</div>
          </motion.div>
        ))}
      </div>

      {/* XP bar */}
      <div className="bg-cream border border-parch-dk rounded-2xl p-4 mb-4">
        <div className="flex justify-between text-[12px] text-ink/60 mb-2">
          <span>Level {level}</span><span>{xp} / {level*200} XP</span>
        </div>
        <div className="h-3 bg-parch-dk rounded-full overflow-hidden">
          <motion.div className="h-full rounded-full" style={{background:'linear-gradient(90deg,#C8860A,#F0C060)'}}
            initial={{width:'0%'}} animate={{width:`${Math.min(100,(xp/(level*200))*100)}%`}} transition={{duration:1,ease:'easeOut'}}/>
        </div>
      </div>

      {/* Mastery rings */}
      <div className="bg-cream border border-parch-dk rounded-2xl p-5 mb-4">
        <h2 className="font-display text-[17px] text-ink font-medium mb-4">
          Topic Mastery · <span className="font-eth text-[12px] text-ink/40">የርዕሰ ብቃት</span>
        </h2>
        <div className="flex flex-wrap gap-5 justify-center sm:justify-start mb-5">
          {Object.entries(topicMastery).map(([t,pct]) => (
            <MasteryRing key={t} pct={Math.round(pct)} label={t.charAt(0).toUpperCase()+t.slice(1)} color={COLORS[t]} size={85}/>
          ))}
        </div>
        <div className="flex flex-col gap-2.5">
          {Object.entries(topicMastery).map(([t,pct]) => (
            <div key={t} className="flex items-center gap-3">
              <span className="text-[12px] text-ink/70 w-28 capitalize flex-shrink-0">{t}</span>
              <div className="flex-1 h-2 bg-parch-dk rounded-full overflow-hidden">
                <motion.div className="h-full rounded-full" style={{background:COLORS[t]}}
                  initial={{width:'0%'}} animate={{width:`${pct}%`}} transition={{duration:.8,ease:'easeOut'}}/>
              </div>
              <span className="text-[11px] text-ink/40 w-8 text-right">{Math.round(pct)}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Badges */}
      <div className="bg-cream border border-parch-dk rounded-2xl p-5">
        <h2 className="font-display text-[17px] text-ink font-medium mb-3">Badges · <span className="font-eth text-[12px] text-ink/40">ሽልማቶች</span></h2>
        {badges.length === 0
          ? <p className="text-[13px] text-ink/40 italic">No badges yet — keep learning! 🌱</p>
          : <div className="flex flex-wrap gap-3">{badges.map(b => (
              <div key={b} className="flex items-center gap-2 bg-parch border border-gold/30 rounded-xl px-3 py-2">
                <span className="text-xl">{BADGES[b]?.icon||'🏅'}</span>
                <span className="text-[12px] text-ink/70">{BADGES[b]?.label||b}</span>
              </div>
            ))}</div>
        }
      </div>
    </div>
  )
}
