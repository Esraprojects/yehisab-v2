import React from 'react'
import { motion } from 'framer-motion'
export default function MasteryRing({ pct=0, size=80, label='', color='#C8860A' }) {
  const r=((size-10)/2), circ=2*Math.PI*r
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{width:size,height:size}}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#E8D8B0" strokeWidth={8}/>
          <motion.circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={8}
            strokeLinecap="round" strokeDasharray={circ}
            initial={{strokeDashoffset:circ}} animate={{strokeDashoffset:circ-(pct/100)*circ}}
            transition={{duration:1.2,ease:'easeOut'}}/>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-[14px] font-bold text-ink">{Math.round(pct)}%</span>
        </div>
      </div>
      {label&&<span className="text-[11px] text-ink/60 font-medium text-center">{label}</span>}
    </div>
  )
}
