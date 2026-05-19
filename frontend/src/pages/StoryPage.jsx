import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../lib/store.js'

const CHAPTERS = [
  { id:1, unlockAt:0, icon:'🏛', setting:'Ancient Aksum, 400 AD', char:'Yared · ያሬድ',
    title:"The Merchant's Puzzle", eth:'የነጋዴው እንቆቅልሽ', color:'from-amber-900/60',
    story:`Yared, a young merchant from Aksum, must divide 17 bags of grain equally among 3 villages after the great harvest festival. The elders have gathered under the towering obelisk.\n\n"Young Yared," says Elder Miriam, "can you tell us what fraction each village gets — and how much is left over?"`,
    question:'If 17 bags are divided among 3 villages, what does each village get?',
    answer:'5 and 2/3 bags (17/3)', hint:'How many times does 3 go into 17? The remainder becomes your numerator.' },
  { id:2, unlockAt:2, icon:'👑', setting:'Gondar Palace, 1700 AD', char:'Selome · ሰሎሜ',
    title:"The Queen's Code", eth:'የንግሥቲቱ ምስጢር', color:'from-purple-900/60',
    story:`Princess Selome studies in the grand library of Gondar. Her tutor has hidden a message that unlocks only when four multiplication puzzles are solved. The palace walls glow with candlelight.\n\n"Your Highness, the code is a number. Each digit is a product. Solve them all to open the royal vault!"`,
    question:'What is 9 × 9? (First digit of the code)', answer:'81', hint:'9×9 — think of (10-1)×9 = 90-9' },
  { id:3, unlockAt:5, icon:'⛪', setting:'Lalibela, 1200 AD', char:'Giorgis · ጊዮርጊስ',
    title:"The Lalibela Builder", eth:'የላሊበላ ሰሪ', color:'from-orange-900/60',
    story:`Master builder Giorgis designs the famous rock-hewn churches. To carve the perfect circular window for the holy sanctuary, he must calculate exact measurements in the ancient rock.\n\n"The window must have radius 3 arm-lengths. How much stone must we remove?"`,
    question:'Area of circle with radius 3? (π≈3.14)', answer:'28.26 sq. arm-lengths', hint:'Area = π × r². Substitute π=3.14 and r=3.' },
  { id:4, unlockAt:8, icon:'☕', setting:'Kaffa Region — birthplace of coffee',char:'Hirut · ሂሩት',
    title:"The Coffee Mathematician", eth:'የቡና ሂሳብ', color:'from-brown-900/60',
    story:`Hirut's family has grown coffee in the forests of Kaffa for generations. She must set the price for market day in Jimma using algebra.\n\n"If I sell each bag for x Birr, have 15 bags, and costs are 120 Birr — I need 180 Birr profit. What should x be?"`,
    question:'Solve: 15x − 120 = 180', answer:'x = 20 Birr per bag', hint:'Add 120 to both sides, then divide by 15.' },
]

export default function StoryPage() {
  const { level } = useStore()
  const [active, setActive]   = useState(null)
  const [showAns, setShowAns] = useState(false)
  const [showHint,setShowHnt] = useState(false)

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <div className="bg-ink rounded-2xl p-5 mb-5 border border-gold/30 relative overflow-hidden">
        <div className="absolute right-4 top-0 font-eth text-[80px] text-gold/5 pointer-events-none leading-none">ሰ</div>
        <div className="eth-stripe mb-4"/>
        <div className="text-[10px] text-gold uppercase tracking-widest mb-2">Story Mode · ታሪክ</div>
        <h1 className="font-display text-2xl text-parch font-medium">Math Through Ethiopian History</h1>
        <p className="text-[13px] text-parch/40 mt-1">Journey through ancient Ethiopia and solve real math problems</p>
      </div>

      {!active && (
        <div className="grid sm:grid-cols-2 gap-4">
          {CHAPTERS.map((ch,i) => {
            const locked = level < ch.unlockAt
            return (
              <motion.div key={ch.id} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:i*.1}}
                onClick={() => !locked && (setActive(ch),setShowAns(false),setShowHnt(false))}
                className={`bg-gradient-to-br ${ch.color} bg-ink rounded-2xl p-5 border relative overflow-hidden cursor-pointer transition-all
                  ${locked ? 'opacity-50 cursor-not-allowed border-parch/10' : 'border-gold/30 hover:border-gold/60 hover:scale-[1.02] active:scale-[.99]'}`}>
                <div className="absolute right-3 top-2 text-[60px] opacity-10 pointer-events-none leading-none">{ch.icon}</div>
                <div className="text-[10px] text-gold uppercase tracking-widest mb-2">Ch.{ch.id} · {ch.setting}</div>
                <h3 className="font-display text-[17px] text-parch font-medium mb-0.5">{ch.title}</h3>
                <p className="font-eth text-[11px] text-parch/40 mb-3">{ch.eth}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-parch/40">{ch.char}</span>
                  {locked
                    ? <span className="text-[10px] text-parch/30">🔒 Level {ch.unlockAt}</span>
                    : <span className="text-[10px] bg-gold/20 text-gold-lt px-2 py-0.5 rounded-full">▶ Start</span>}
                </div>
              </motion.div>
            )
          })}
        </div>
      )}

      <AnimatePresence>
        {active && (
          <motion.div initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}}>
            <button onClick={()=>setActive(null)} className="text-[12px] text-ink/40 hover:text-ink mb-4 transition-colors">← Back to chapters</button>
            <div className={`bg-gradient-to-br ${active.color} bg-ink rounded-2xl p-6 mb-4 border border-gold/30 relative overflow-hidden`}>
              <div className="absolute right-4 top-0 text-[80px] opacity-10 pointer-events-none leading-none">{active.icon}</div>
              <div className="text-[10px] text-gold uppercase tracking-widest mb-2">Chapter {active.id} · {active.setting}</div>
              <h2 className="font-display text-2xl text-parch font-medium mb-1">{active.title}</h2>
              <p className="font-eth text-[12px] text-parch/40 mb-5">{active.eth}</p>
              <div className="eth-stripe mb-5"/>
              <p className="text-[14px] text-parch/70 leading-relaxed whitespace-pre-line">{active.story}</p>
            </div>
            <div className="bg-gold/10 border border-gold/30 rounded-2xl p-5 mb-4">
              <div className="text-[10px] text-gold uppercase tracking-widest mb-3">🎯 Your Challenge</div>
              <p className="font-display text-[17px] text-ink mb-4">{active.question}</p>
              <div className="flex gap-2 flex-wrap">
                <button onClick={()=>setShowHnt(h=>!h)} className="btn-ink text-[13px] flex items-center gap-1.5">
                  <span className="font-eth">ቀ</span>{showHint?'Hide hint':'Qemer hint'}
                </button>
                <button onClick={()=>setShowAns(a=>!a)} className="btn-outline text-[13px]">
                  {showAns?'Hide answer':'Reveal answer'}
                </button>
              </div>
              <AnimatePresence>
                {showHint && (
                  <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}}
                    className="mt-3 bg-parch border border-gold/20 rounded-xl p-3 text-[13px] text-ink2">
                    <span className="text-gold-dk font-medium">Qemer: </span>{active.hint}
                  </motion.div>
                )}
                {showAns && (
                  <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}}
                    className="mt-3 bg-eth-lt border border-eth rounded-xl p-3 text-[13px] text-eth-dk font-medium">
                    ✅ {active.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
