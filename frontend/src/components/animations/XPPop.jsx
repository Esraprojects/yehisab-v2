import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

let addPop = ()=>{}
export function triggerXPPop(amount) { addPop(amount) }

export default function XPPop() {
  const [pops, setPops] = useState([])
  useEffect(()=>{
    addPop = (amount)=>{
      const id = Date.now()
      setPops(p=>[...p,{id,amount}])
      setTimeout(()=>setPops(p=>p.filter(x=>x.id!==id)),1600)
    }
  },[])
  return (
    <div className="fixed inset-0 pointer-events-none z-[9998]">
      <AnimatePresence>
        {pops.map(p=>(
          <motion.div key={p.id}
            initial={{y:0,opacity:1,scale:0.8,x:'-50%'}}
            animate={{y:-90,opacity:0,scale:1.3,x:'-50%'}}
            exit={{opacity:0}}
            transition={{duration:1.4,ease:'easeOut'}}
            className="absolute left-1/2 top-1/2 font-display text-3xl font-bold text-gold drop-shadow-lg"
          >+{p.amount} XP</motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
