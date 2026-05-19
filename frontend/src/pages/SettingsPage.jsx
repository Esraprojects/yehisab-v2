import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../lib/store.js'
import { checkHealth } from '../lib/api.js'

export default function SettingsPage() {
  const { name, setName, lang, setLang, avatar, setAvatar } = useStore()
  const [nameVal, setNV] = useState(name)
  const [saved, setSaved] = useState(false)
  const [health, setHealth] = useState(null)
  const [checking, setChk] = useState(false)

  const save = () => { setName(nameVal.trim()||name); setSaved(true); setTimeout(()=>setSaved(false),2000) }

  const check = async () => {
    setChk(true)
    try { const d = await checkHealth(); setHealth({ ok:true, ...d }) }
    catch { setHealth({ ok:false, error:'Backend not reachable on port 3001' }) }
    setChk(false)
  }

  const AVATARS = ['🦁','🐆','🦅','🦒','🐘','🌍','⭐','🔥']

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="bg-ink rounded-2xl p-5 mb-5 border border-gold/30">
        <div className="eth-stripe mb-4"/>
        <div className="text-[10px] text-gold uppercase tracking-widest mb-2">Settings · ቅንጅቶች</div>
        <h1 className="font-display text-2xl text-parch font-medium">Account & Preferences</h1>
      </div>

      {/* Free banner */}
      <div className="bg-eth-lt border border-eth rounded-2xl p-4 mb-4 flex gap-3">
        <span className="text-2xl">✅</span>
        <div>
          <div className="text-[13px] font-medium text-eth-dk mb-1">$0 Total Cost</div>
          <div className="text-[12px] text-eth-dk/80 leading-relaxed">
            Frontend: React + Vite · Backend: Node.js Express · AI: Groq free API (llama3-70b) · Hosting: Railway + Vercel free tiers
          </div>
        </div>
      </div>

      {/* Profile */}
      <div className="bg-cream border border-parch-dk rounded-2xl p-5 mb-4">
        <h2 className="text-[14px] font-medium text-ink mb-4">Profile</h2>
        <div className="mb-3">
          <label className="block text-[10px] uppercase tracking-widest text-ink/40 mb-1.5">Avatar</label>
          <div className="flex gap-2 flex-wrap">
            {AVATARS.map(a => (
              <button key={a} onClick={()=>setAvatar(a)}
                className={`text-2xl w-9 h-9 rounded-xl border-2 transition-all active:scale-90
                  ${avatar===a?'border-gold bg-parch scale-110':'border-parch-dk hover:border-gold/40'}`}>{a}</button>
            ))}
          </div>
        </div>
        <div className="mb-3">
          <label className="block text-[10px] uppercase tracking-widest text-ink/40 mb-1.5">Name</label>
          <input value={nameVal} onChange={e=>setNV(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-parch-dk bg-parch text-[14px] text-ink outline-none focus:border-gold transition-colors"/>
        </div>
        <div className="mb-4">
          <label className="block text-[10px] uppercase tracking-widest text-ink/40 mb-1.5">Language</label>
          <div className="flex gap-2">
            {[['en','English'],['am','አማርኛ'],['both','Both']].map(([v,l])=>(
              <button key={v} onClick={()=>setLang(v)}
                className={`px-4 py-2 rounded-xl border text-[13px] transition-all active:scale-95
                  ${lang===v?'bg-ink border-gold text-gold-lt font-medium':'border-parch-dk text-ink2 hover:border-gold/30'}`}>{l}</button>
            ))}
          </div>
        </div>
        <button onClick={save}
          className={`w-full py-2.5 rounded-xl font-medium text-[14px] transition-all active:scale-98
            ${saved?'bg-eth text-white':'bg-gold text-ink hover:bg-gold-dk'}`}>
          {saved?'✅ Saved!':'Save Changes'}
        </button>
      </div>

      {/* Backend status */}
      <div className="bg-cream border border-parch-dk rounded-2xl p-5 mb-4">
        <h2 className="text-[14px] font-medium text-ink mb-3">Backend Status</h2>
        <button onClick={check} disabled={checking}
          className="btn-ink text-[13px] disabled:opacity-50 mb-3">
          {checking?'Checking…':'Check Connection'}
        </button>
        {health && (
          <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}}
            className={`rounded-xl px-4 py-3 text-[12px] leading-relaxed
              ${health.ok?'bg-eth-lt border border-eth text-eth-dk':'bg-ethr-lt border border-ethr text-ethr-dk'}`}>
            {health.ok ? `✅ Running · AI: ${health.provider} · Model: ${health.model}` : `❌ ${health.error}`}
          </motion.div>
        )}
      </div>

      {/* Groq key guide */}
      <div className="bg-cream border border-parch-dk rounded-2xl p-5 mb-4">
        <h2 className="text-[14px] font-medium text-ink mb-3">Get Free Groq API Key</h2>
        <ol className="flex flex-col gap-2">
          {['Go to console.groq.com','Click Sign Up (no credit card)','API Keys → Create API Key','Copy the key (starts with gsk_…)','Open backend/.env','Replace your_groq_api_key_here with your key','Restart backend: Ctrl+C then npm run dev'].map((s,i)=>(
            <li key={i} className="flex gap-3 text-[12.5px] text-ink2">
              <span className="w-5 h-5 rounded-full bg-gold/20 text-gold-dk flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">{i+1}</span>
              {s}
            </li>
          ))}
        </ol>
      </div>

      {/* Reset */}
      <div className="bg-cream border border-parch-dk rounded-2xl p-5">
        <h2 className="text-[14px] font-medium text-ink mb-2">Reset Progress</h2>
        <p className="text-[12px] text-ink/50 mb-3">Clears all XP, mastery, and badges. Cannot be undone.</p>
        <button onClick={()=>{if(window.confirm('Reset ALL progress? This cannot be undone.')){localStorage.clear();window.location.reload()}}}
          className="btn-danger text-[13px]">Reset Everything</button>
      </div>
    </div>
  )
}
