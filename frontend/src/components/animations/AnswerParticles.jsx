import React, { useEffect, useRef } from 'react'
export default function AnswerParticles({ type, active }) {
  const ref = useRef(null)
  useEffect(()=>{
    if(!active||!ref.current) return
    const c=ref.current, ctx=c.getContext('2d')
    c.width=window.innerWidth; c.height=window.innerHeight
    const colors=type==='correct'?['#C8860A','#F0C060','#1A6B2A','#D4EDD9','#fff']:['#B22222','#F5D5D5','#C8860A']
    const ps=Array.from({length:type==='correct'?70:30},()=>({
      x:c.width/2,y:c.height/2,
      vx:(Math.random()-.5)*(type==='correct'?16:8),
      vy:(Math.random()-.5)*(type==='correct'?16:8)-5,
      r:Math.random()*6+2, life:1,
      color:colors[Math.floor(Math.random()*colors.length)],
      shape:type==='correct'&&Math.random()>.5?'star':'circle',
      rot:Math.random()*Math.PI*2,rotS:(Math.random()-.5)*.2,
    }))
    let raf
    function draw(){
      ctx.clearRect(0,0,c.width,c.height)
      let alive=false
      ps.forEach(p=>{
        p.x+=p.vx; p.y+=p.vy; p.vy+=0.35; p.vx*=0.98; p.life-=0.02; p.rot+=p.rotS
        if(p.life<=0) return; alive=true
        ctx.save(); ctx.globalAlpha=p.life; ctx.fillStyle=p.color
        if(p.shape==='star'){
          ctx.translate(p.x,p.y); ctx.rotate(p.rot); ctx.beginPath()
          for(let i=0;i<5;i++){const a=(i*4*Math.PI/5)-Math.PI/2;ctx.lineTo(Math.cos(a)*p.r,Math.sin(a)*p.r)}
          ctx.closePath(); ctx.fill()
        } else {
          ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill()
        }
        ctx.restore()
      })
      if(alive) raf=requestAnimationFrame(draw)
    }
    draw()
    return ()=>cancelAnimationFrame(raf)
  },[active,type])
  if(!active) return null
  return <canvas ref={ref} className="fixed inset-0 z-[9997] pointer-events-none"/>
}
