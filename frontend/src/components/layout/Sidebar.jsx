import React from 'react'
import { useStore } from '../../lib/store.js'
import { Lock } from 'lucide-react'

const TOPICS = [
  { id:'fractions',      label:'Fractions',      eth:'ክፍልፋዮች', icon:'ፍ', bg:'#FEF3C7', unlockAt:0 },
  { id:'multiplication', label:'Multiplication',  eth:'ማባዛት',   icon:'ም', bg:'#D4EDD9', unlockAt:0 },
  { id:'geometry',       label:'Geometry',        eth:'ጂኦሜትሪ', icon:'ጂ', bg:'#E0F2FE', unlockAt:1 },
  { id:'algebra',        label:'Algebra',         eth:'አልጀብራ', icon:'አ', bg:'#EDE9FE', unlockAt:3 },
  { id:'statistics',     label:'Statistics',      eth:'ስታቲስቲክስ',icon:'ስ', bg:'#FEE2E2', unlockAt:5 },
]

export default function Sidebar() {
  const { currentTopic, setTopic, level, xp, correct, streak, bestStreak, topicMastery, gamesPlayed, gameWins } = useStore()

  return (
    <aside className="w-[220px] flex-shrink-0 bg-parch border-r border-parch-dk flex flex-col gap-3 p-3 overflow-y-auto">
      {/* Stats */}
      <div className="bg-ink rounded-2xl p-3 border border-gold/30">
        <div className="text-[9px] uppercase tracking-widest text-gold mb-2 font-eth">🔥 ተከታታይ</div>
        <div className="font-display text-3xl text-gold font-bold leading-none">{streak}</div>
        <div className="text-[11px] text-parch/50 mt-0.5">day streak · best: {bestStreak}</div>
        <div className="grid grid-cols-2 gap-1 mt-2">
          {[['⭐',xp,'XP'],['✅',correct,'Correct'],['🎮',gamesPlayed,'Games'],['🏆',gameWins,'Wins']].map(([ic,v,l])=>(
            <div key={l} className="bg-gold/10 border border-gold/20 rounded-lg px-1.5 py-1 text-center">
              <div className="text-[13px] font-medium text-gold-lt">{v}</div>
              <div className="text-[9px] text-parch/40 leading-none mt-0.5">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Topics */}
      <div>
        <div className="text-[9px] uppercase tracking-widest text-ink/40 mb-1.5 px-1">Topics / ርዕሶች</div>
        <div className="flex flex-col gap-1">
          {TOPICS.map(({ id, label, eth, icon, bg, unlockAt }) => {
            const locked  = level < unlockAt
            const active  = currentTopic === id
            const mastery = topicMastery[id] || 0
            return (
              <button key={id} onClick={() => !locked && setTopic(id)} disabled={locked}
                className={`w-full text-left px-2.5 py-2 rounded-xl border flex items-center gap-2 transition-all
                  ${locked ? 'opacity-40 cursor-not-allowed border-transparent' : 'cursor-pointer'}
                  ${active ? 'bg-ink border-gold text-gold-lt' : 'border-transparent hover:bg-parch-dk text-ink2'}
                `}>
                {locked
                  ? <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-parch-dk flex-shrink-0"><Lock size={11} className="text-ink/30"/></div>
                  : <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 font-eth text-sm" style={{background:bg}}>{icon}</div>
                }
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] font-medium truncate">{label}</div>
                  <div className="text-[10px] opacity-50 truncate">{locked ? `Lv${unlockAt}` : eth}</div>
                  {!locked && (
                    <div className="mt-1 h-1 bg-parch-dk rounded-full overflow-hidden">
                      <div className="h-full bg-gold rounded-full transition-all duration-700" style={{width:`${mastery}%`}}/>
                    </div>
                  )}
                </div>
                {!locked && mastery >= 80 && <span className="text-gold text-xs">★</span>}
              </button>
            )
          })}
        </div>
      </div>
    </aside>
  )
}
