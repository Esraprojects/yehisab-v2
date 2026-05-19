import React from 'react'
import { motion } from 'framer-motion'
export default function EthiopianLoader({ size=48, text='Loading…' }) {
  return (
    <div className="flex flex-col items-center gap-4 py-12">
      <motion.div animate={{rotate:360}} transition={{duration:2,repeat:Infinity,ease:'linear'}} style={{width:size,height:size}} className="relative">
        {[0,45,90,135].map((deg,i)=>(
          <motion.div key={i} animate={{opacity:[0.3,1,0.3]}} transition={{duration:1,repeat:Infinity,delay:i*0.25}}
            style={{position:'absolute',top:'50%',left:'50%',width:size*.85,height:size*.18,
              transform:`translate(-50%,-50%) rotate(${deg}deg)`,
              background:'linear-gradient(90deg,#C8860A,#F0C060,#C8860A)',borderRadius:size*.05}}/>
        ))}
        <div style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',width:size*.22,height:size*.22}} className="bg-gold rounded-full"/>
      </motion.div>
      {text && <p className="text-[13px] text-ink/50 animate-shimmer">{text}</p>}
    </div>
  )
}
