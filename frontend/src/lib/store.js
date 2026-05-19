import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useStore = create(
  persist(
    (set, get) => ({
      name:'', sessionId: typeof crypto !== 'undefined' ? crypto.randomUUID() : 'session-1',
      lang:'en', avatar:'🦁',
      xp:0, level:1, streak:0, bestStreak:0, correct:0, wrong:0,
      badges:[], gamesPlayed:0, gameWins:0,
      topicMastery:{ fractions:0, multiplication:0, geometry:0, algebra:0, statistics:0 },
      currentTopic:'fractions',
      toast:null,

      setName:(n)=>set({name:n}),
      setLang:(l)=>set({lang:l}),
      setAvatar:(a)=>set({avatar:a}),
      setTopic:(t)=>set({currentTopic:t}),

      addXP:(amount)=>{
        const newXP = get().xp + amount
        const newLevel = Math.floor(newXP/200)+1
        const oldLevel = get().level
        set({ xp:newXP, level:newLevel })
        if(newLevel > oldLevel) get().fireToast({ icon:'🏆', title:`Level ${newLevel} Unlocked!`, sub:'Gobez! ደረጃ ወጣ!' })
      },

      recordAnswer:(correct, topic, xpGained)=>{
        const s = get()
        const newStreak = correct ? s.streak+1 : 0
        const newBest   = Math.max(s.bestStreak, newStreak)
        const mastery   = { ...s.topicMastery }
        if(topic) mastery[topic] = Math.min(100, Math.max(0, (mastery[topic]||0)+(correct?6:-2)))
        const badges = [...s.badges]
        const newCorrect = correct ? s.correct+1 : s.correct

        // Badge checks
        if(correct && newStreak===5 && !badges.includes('streak5')){
          badges.push('streak5')
          get().fireToast({ icon:'🔥', title:'5 Streak!', sub:'Incredible focus! ምርጥ ነህ!' })
        }
        if(newCorrect===10 && !badges.includes('correct10')){
          badges.push('correct10')
          get().fireToast({ icon:'🌟', title:'10 Correct!', sub:'Gobez! Betam tiru!' })
        }
        if(newCorrect===25 && !badges.includes('correct25')){
          badges.push('correct25')
          get().fireToast({ icon:'🏅', title:'25 Correct!', sub:'Math legend! ሂሳብ ንጉስ!' })
        }
        set({ correct:newCorrect, wrong:correct?s.wrong:s.wrong+1, streak:newStreak, bestStreak:newBest, topicMastery:mastery, badges })
        if(correct) get().addXP(xpGained||10)
      },

      recordGame:(won, score)=>{
        const s = get()
        set({ gamesPlayed:s.gamesPlayed+1, gameWins:won?s.gameWins+1:s.gameWins })
        if(won){ get().addXP(score||50); get().fireToast({ icon:'🎮', title:'Game Won!', sub:`+${score||50} XP earned! ተሸናፊ!` }) }
      },

      fireToast:(toast)=>{
        set({ toast })
        setTimeout(()=>set({ toast:null }), 3800)
      },
    }),
    {
      name:'yehisab-v2',
      partialize:(s)=>({
        name:s.name, sessionId:s.sessionId, lang:s.lang, avatar:s.avatar,
        xp:s.xp, level:s.level, streak:s.streak, bestStreak:s.bestStreak,
        correct:s.correct, wrong:s.wrong, badges:s.badges,
        gamesPlayed:s.gamesPlayed, gameWins:s.gameWins, topicMastery:s.topicMastery,
      }),
    }
  )
)
