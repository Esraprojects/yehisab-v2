import axios from 'axios'
const BASE = (import.meta.env.VITE_API_URL||'')
const api = axios.create({ baseURL:`${BASE}/api`, timeout:30000 })

export const fetchQuestions = (topic, limit=10) => api.get(`/questions/${topic}?limit=${limit}`).then(r=>r.data)
export const fetchGameQuestions = (topic) => api.get(`/questions/${topic}/game`).then(r=>r.data)
export const checkHealth = () => api.get('/health').then(r=>r.data)

export const qemerChat    = (messages) => api.post('/ai/chat',{messages}).then(r=>r.data)
export const qemerHint    = (question,topic,studentAnswer,history) => api.post('/ai/hint',{question,topic,studentAnswer,history}).then(r=>r.data)
export const qemerError   = (question,wrong,correct,topic) => api.post('/ai/explain-error',{question,wrong,correct,topic}).then(r=>r.data)
export const qemerConcept = (concept,name) => api.post('/ai/concept',{concept,name}).then(r=>r.data)
export const qemerGame    = (question,topic,correct) => api.post('/ai/game-comment',{question,topic,correct}).then(r=>r.data)

export const getProgress    = (id) => api.get(`/progress/${id}`).then(r=>r.data)
export const postAnswer     = (id,correct,topic,xpGained) => api.post(`/progress/${id}/answer`,{correct,topic,xpGained}).then(r=>r.data)
export const postGameResult = (id,won,score) => api.post(`/progress/${id}/game`,{won,score}).then(r=>r.data)

export function streamQemer(messages, onToken, onDone, onError) {
  const ctrl = new AbortController()
  fetch(`${BASE}/api/ai/stream`,{
    method:'POST', signal:ctrl.signal,
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({messages}),
  }).then(async res=>{
    if(!res.ok){ onError?.(`HTTP ${res.status}`); return }
    const reader = res.body.getReader()
    const dec = new TextDecoder()
    let buf=''
    while(true){
      const {done,value}=await reader.read()
      if(done) break
      buf += dec.decode(value,{stream:true})
      const lines=buf.split('\n'); buf=lines.pop()
      for(const line of lines){
        if(!line.startsWith('data: ')) continue
        try{
          const d=JSON.parse(line.slice(6))
          if(d.token) onToken(d.token)
          if(d.done){ onDone?.(); return }
          if(d.error){ onError?.(d.error); return }
        }catch{}
      }
    }
    onDone?.()
  }).catch(e=>{ if(e.name!=='AbortError') onError?.(e.message) })
  return ()=>ctrl.abort()
}
