import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import aiRoutes from './routes/ai.js'
import progressRoutes from './routes/progress.js'
import questionsRoutes from './routes/questions.js'

const app = express()

app.use(helmet({ contentSecurityPolicy:false }))
app.use(cors({ origin: process.env.FRONTEND_URL||'http://localhost:5173', credentials:true }))
app.use(express.json({ limit:'20kb' }))

const aiLimiter = rateLimit({ windowMs:60000, max:40, message:{ error:'Slow down a bit — even Qemer needs to breathe! 😅' } })

app.use('/api/ai', aiLimiter, aiRoutes)
app.use('/api/progress', progressRoutes)
app.use('/api/questions', questionsRoutes)


app.get('/api/health', (_req, res) => res.json({
  status:'ok', provider:process.env.AI_PROVIDER||'groq',
  model:process.env.GROQ_MODEL||'llama3-70b-8192', ts:new Date().toISOString()
}))

app.use((_req, res) => res.status(404).json({ error:'Route not found' }))
app.use((err,_req,res,_next) => { console.error(err); res.status(500).json({ error:'Server error' }) })

const PORT = process.env.PORT||3001
app.listen(PORT, () => {
  console.log(`\n🇪🇹  Ye-Hisab Bét v2 → http://localhost:${PORT}`)
  console.log(`     AI: ${process.env.AI_PROVIDER||'groq'} / ${process.env.GROQ_MODEL||'llama3-70b-8192'}`)
  console.log(`     Key set: ${(process.env.GROQ_API_KEY||'').length > 10 ? '✅ YES' : '⚠️  NO (mock mode)'}\n`)
})
