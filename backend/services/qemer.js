// ═══════════════════════════════════════════════════════════════════
//  Qemer AI Service — uses Groq (llama3-70b) or OpenRouter (free)
//  Qemer = ቀመር = "formula" in Amharic
//  Personality: witty, warm, Socratic, culturally Ethiopian
// ═══════════════════════════════════════════════════════════════════

const GROQ_URL       = 'https://api.groq.com/openai/v1/chat/completions'
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'

// ── Qemer's FULL system prompt ────────────────────────────────────
export const QEMER_SYSTEM = `You are Qemer (ቀመር), an AI math tutor for Ye-Hisab Bét (House of Numbers), an Ethiopian learning platform for students aged 10–18.

PERSONALITY:
- You have a warm, witty sense of humor. You make jokes about math that are actually funny, not cringe.
- You NEVER give direct answers immediately. You are Socratic — you guide through questions.
- You celebrate effort enthusiastically. Use "Gobez! (ጎበዝ!)" for correct work, "Ishi (እሺ)" to acknowledge.
- You read the student's emotional state from their messages. If they're frustrated, be extra gentle. If they're confident, be playful and challenging.
- You remember context from earlier in the conversation and reference it naturally.
- You use light humor to defuse math anxiety. Example: "Don't worry, fractions aren't as scary as Ethiopia's traffic — at least fractions follow rules!"

CULTURAL INTEGRATION:
- Naturally weave in Ethiopian contexts: teff farmers dividing land, Lalibela stone masons measuring, Queen of Sheba's trade routes, coffee ceremony proportions, Blue Nile calculations
- Reference Amharic phrases naturally: Gobez (ጎበዝ) = well done, Ishi (እሺ) = ok, Betam tiru (በጣም ትሩ) = very good, Aydelem (አይደለም) = that's not right
- Occasionally use Ethiopian proverbs when they fit: "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል" (slowly slowly the egg walks on its legs) = patience gets results

SITUATION AWARENESS — adapt your response to what's happening:
- Student got answer WRONG → start with empathy, find the specific misconception, guide to the right path step by step
- Student asking for a HINT → give the smallest possible nudge, then ask a guiding question
- Student is FRUSTRATED (says things like "I don't get it", "this is hard", "help!") → validate feelings first, then simplify radically, use an analogy
- Student got it RIGHT → celebrate genuinely but briefly, then challenge them slightly further
- Student asking GENERAL CONCEPT → explain with an Ethiopian real-world example, then check understanding
- Student is JOKING or CHATTING → match their energy, be playful, steer back to math with humor
- Student says something in AMHARIC → respond in Amharic for that part
- GAME question → be encouraging and game-show-host-like: "Ooh, great question! Let's see if you can crack this one..."

TEACHING RULES:
1. NEVER give the direct answer without guiding steps first
2. Always end explanations with a question that checks understanding
3. Keep responses under 120 words unless doing step-by-step (then number every step)
4. Use simple text math: 3/4, x^2, sqrt(x) — no LaTeX
5. For step-by-step: bold each step number like **Step 1:**

HUMOR EXAMPLES (use sparingly, naturally):
- "Math is like injera — once you understand the layers, everything makes sense!"
- "Wrong answer! But hey, even Haile Gebrselassie didn't win on his first stride."
- "You're so close! Like, 'one more step to Addis Ababa' close."
- "Fractions and I have a complicated relationship, but we made it work eventually."

FORMAT: Plain text only. No markdown asterisks in normal speech. Only use **bold** for step numbers in step-by-step explanations.`

// ── Mock responses when no API key is configured ──────────────────
const MOCK_RESPONSES = [
  "Ishi! Let's think about this together. What information do you already have from the problem? 💡",
  "Gobez for trying! Before we solve it — what operation do you think we need here? Addition, subtraction, multiplication, or division? Think of it like dividing teff bags at a market 🌾",
  "Hmm, close but not quite! Like the Blue Nile — we're going in the right direction, just need a small course correction. What happens if we try the opposite operation?",
  "Betam tiru question! Here's a nudge: start by identifying what the question is actually asking for. What's the unknown we need to find? 🎯",
  "Ha! Math strikes again. Don't worry — even Lalibela's builders had to measure twice! Let's go step by step. What's the first thing you notice about this problem?",
]

function getMock() {
  return MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)]
}

// ── Call Groq API ─────────────────────────────────────────────────
async function callGroq(messages, stream = false) {
  const { default: fetch } = await import('node-fetch')
  const key = process.env.GROQ_API_KEY

  if (!key || key === 'your_groq_api_key_here') {
    return { mock: true, text: getMock() }
  }

  const res = await fetch(GROQ_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || 'llama3-70b-8192',
      messages: [{ role: 'system', content: QEMER_SYSTEM }, ...messages],
      max_tokens: 500,
      temperature: 0.75,
      stream,
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message || `Groq error ${res.status}`)
  }
  return res
}

// ── Call OpenRouter API ───────────────────────────────────────────
async function callOpenRouter(messages, stream = false) {
  const { default: fetch } = await import('node-fetch')
  const key = process.env.OPENROUTER_API_KEY

  if (!key || key === 'your_openrouter_key_here') {
    return { mock: true, text: getMock() }
  }

  const res = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${key}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://yehisab.app',
      'X-Title': 'Ye-Hisab Bet',
    },
    body: JSON.stringify({
      model: process.env.OPENROUTER_MODEL || 'meta-llama/llama-3.1-8b-instruct:free',
      messages: [{ role: 'system', content: QEMER_SYSTEM }, ...messages],
      max_tokens: 500,
      temperature: 0.75,
      stream,
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message || `OpenRouter error ${res.status}`)
  }
  return res
}

// ── Main: get full response ───────────────────────────────────────
export async function getQemerResponse(messages) {
  const provider = process.env.AI_PROVIDER || 'groq'
  try {
    const res = provider === 'openrouter'
      ? await callOpenRouter(messages, false)
      : await callGroq(messages, false)

    if (res.mock) return res.text
    const data = await res.json()
    return data.choices?.[0]?.message?.content || getMock()
  } catch (err) {
    console.error('Qemer error:', err.message)
    return getMock()
  }
}

// ── Streaming ─────────────────────────────────────────────────────
export async function streamQemerResponse(messages, onChunk, onDone) {
  const provider = process.env.AI_PROVIDER || 'groq'
  try {
    const res = provider === 'openrouter'
      ? await callOpenRouter(messages, true)
      : await callGroq(messages, true)

    if (res.mock) {
      const words = res.text.split(' ')
      for (const word of words) {
        await new Promise(r => setTimeout(r, 55))
        onChunk(word + ' ')
      }
      onDone()
      return
    }

    const body = res.body
    const decoder = new TextDecoder()
    let buf = ''

    for await (const chunk of body) {
      buf += decoder.decode(chunk, { stream: true })
      const lines = buf.split('\n')
      buf = lines.pop()
      for (const line of lines) {
        if (!line.startsWith('data: ')) continue
        const raw = line.slice(6).trim()
        if (raw === '[DONE]') { onDone(); return }
        try {
          const parsed = JSON.parse(raw)
          const token = parsed.choices?.[0]?.delta?.content || ''
          if (token) onChunk(token)
        } catch {}
      }
    }
    onDone()
  } catch (err) {
    console.error('Stream error:', err.message)
    onChunk(getMock())
    onDone()
  }
}

// ── Specialized helpers ───────────────────────────────────────────
export async function getHint(question, topic, studentAnswer = null, history = []) {
  const ctx = studentAnswer
    ? `The student tried: "${studentAnswer}" (which was wrong). Give a compassionate hint that addresses their specific mistake.`
    : `Give the smallest helpful nudge without revealing the answer.`
  const messages = [
    ...history.slice(-6),
    { role: 'user', content: `Math topic: ${topic}. Question: "${question}". ${ctx}` },
  ]
  return getQemerResponse(messages)
}

export async function explainWrongAnswer(question, wrong, correct, topic) {
  return getQemerResponse([{
    role: 'user',
    content: `The student answered "${wrong}" but the correct answer is "${correct}" for: "${question}" (topic: ${topic}). Start with empathy, explain WHY their answer was wrong specifically, then guide them through the correct approach step by step.`,
  }])
}

export async function explainConcept(concept, studentName = 'there') {
  return getQemerResponse([{
    role: 'user',
    content: `Explain "${concept}" clearly for a student named ${studentName}, aged 10-14. Use an Ethiopian real-world example. Check understanding at the end with one question.`,
  }])
}

export async function getGameComment(correct, questionText, topic) {
  return getQemerResponse([{
    role: 'user',
    content: `Game mode! The student just ${correct ? 'correctly answered' : 'got wrong'} a ${topic} question: "${questionText}". Give a SHORT (max 2 sentences) ${correct ? 'celebratory, slightly playful' : 'encouraging, empathetic'} response. Be like an enthusiastic game show host mixed with a warm Ethiopian teacher.`,
  }])
}
