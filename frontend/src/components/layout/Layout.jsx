import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { BookOpen, Gamepad2, BarChart2, BookMarked, Settings, ChevronLeft, ChevronRight } from 'lucide-react'
import { useStore } from '../../lib/store.js'
import Sidebar from './Sidebar.jsx'
import QemerPanel from '../ai/QemerPanel.jsx'

export default function Layout({ children }) {
  const { xp, level, name, avatar } = useStore()
  const [qOpen, setQOpen] = useState(false)

  const nav = [
    { to:'/learn', icon:<BookOpen size={15}/>, label:'Learn' },
    { to:'/game',  icon:<Gamepad2 size={15}/>, label:'Game' },
    { to:'/dashboard', icon:<BarChart2 size={15}/>, label:'Progress' },
    { to:'/story', icon:<BookMarked size={15}/>, label:'Story' },
    { to:'/settings', icon:<Settings size={15}/>, label:'Settings' },
  ]

  return (
    <div className="flex flex-col min-h-screen relative z-[1]">
      {/* TOP BAR */}
      <header className="sticky top-0 z-50 bg-ink border-b-[3px] border-gold flex items-center justify-between px-4 lg:px-6 py-2.5 gap-3">
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center font-eth text-xl text-ink font-bold animate-float">ሂ</div>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-eth text-[10px] text-gold-lt">የሂሳብ ቤት</span>
            <span className="font-display text-[15px] text-parch font-medium">Ye-Hisab Bét</span>
          </div>
        </div>

        <nav className="flex gap-1">
          {nav.map(({ to, icon, label }) => (
            <NavLink key={to} to={to}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[12px] transition-all
                 ${isActive ? 'bg-gold border-gold text-ink font-medium' : 'border-gold/20 text-parch/70 hover:bg-gold/15 hover:text-parch'}`
              }
            >
              {icon}<span className="hidden sm:inline">{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={() => setQOpen(o => !o)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[12px] font-medium transition-all
              ${qOpen ? 'bg-gold border-gold text-ink' : 'border-gold/40 text-gold-lt hover:bg-gold/20'}`}>
            <span className="font-eth text-base leading-none">ቀ</span>
            <span className="hidden sm:inline">Qemer</span>
          </button>
          <div className="flex items-center gap-1.5 bg-gold/15 border border-gold/30 rounded-full px-2.5 py-1 text-[12px] text-gold-lt">
            <span className="text-base leading-none">{avatar}</span>
            <span className="font-medium hidden sm:inline">{xp} XP</span>
            <span className="text-gold/50 hidden sm:inline">·</span>
            <span className="text-gold/80 hidden sm:inline">Lv{level}</span>
          </div>
        </div>
      </header>

      {/* BODY */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 relative z-[1]">
          {children}
        </main>
        {/* Qemer panel slide-in */}
        <div className={`flex-shrink-0 border-l border-parch/20 bg-parch/5 backdrop-blur-sm overflow-hidden transition-all duration-300 ${qOpen ? 'w-[360px]' : 'w-0'}`}>
          {qOpen && <QemerPanel onClose={() => setQOpen(false)} />}
        </div>
      </div>
    </div>
  )
}
