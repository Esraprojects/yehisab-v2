import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
export default function Toast({ toast }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div key="toast"
          initial={{y:80,opacity:0,scale:0.9}} animate={{y:0,opacity:1,scale:1}} exit={{y:80,opacity:0,scale:0.9}}
          transition={{type:'spring',stiffness:400,damping:28}}
          className="fixed bottom-6 right-6 z-[9999] bg-ink border border-gold rounded-2xl p-4 flex items-center gap-3 shadow-2xl max-w-xs"
        >
          <span className="text-2xl flex-shrink-0">{toast.icon}</span>
          <div>
            <div className="text-[13px] font-medium text-gold-lt">{toast.title}</div>
            <div className="text-[11px] text-parch/50 mt-0.5">{toast.sub}</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
