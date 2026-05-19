export default {
  content:['./index.html','./src/**/*.{js,jsx}'],
  theme:{
    extend:{
      colors:{
        gold:'#C8860A','gold-lt':'#F0C060','gold-dk':'#7A5006',
        eth:'#1A6B2A','eth-lt':'#D4EDD9','eth-dk':'#0D3D17',
        ethr:'#B22222','ethr-lt':'#F5D5D5','ethr-dk':'#6E1212',
        parch:'#F5EDD6','parch-dk':'#E8D8B0',
        ink:'#1C1208','ink2':'#3D2B10','ink3':'#6B4C22',
        cream:'#FDFAF3',
      },
      fontFamily:{
        eth:['"Noto Serif Ethiopic"','serif'],
        display:['"Playfair Display"','serif'],
        body:['"DM Sans"','sans-serif'],
        mono:['"JetBrains Mono"','monospace'],
      },
      animation:{
        'float':'float 3s ease-in-out infinite',
        'pulse-gold':'pulseGold 2s ease infinite',
        'wiggle':'wiggle 0.5s ease-in-out',
        'pop':'pop 0.4s cubic-bezier(.34,1.56,.64,1)',
        'slide-up':'slideUp 0.3s ease',
        'fade-in':'fadeIn 0.25s ease',
        'bounce-in':'bounceIn 0.6s cubic-bezier(.34,1.56,.64,1)',
        'spin-slow':'spin 3s linear infinite',
        'shimmer':'shimmer 1.5s ease infinite',
        'xp-float':'xpFloat 1.5s ease forwards',
        'shake':'shake 0.5s ease-in-out',
        'glow':'glow 2s ease infinite',
      },
      keyframes:{
        float:{'0%,100%':{transform:'translateY(0)'},'50%':{transform:'translateY(-10px)'}},
        pulseGold:{'0%,100%':{boxShadow:'0 0 0 0 rgba(200,134,10,0.4)'},'50%':{boxShadow:'0 0 0 12px rgba(200,134,10,0)'}},
        wiggle:{'0%,100%':{transform:'rotate(0)'},'25%':{transform:'rotate(-6deg)'},'75%':{transform:'rotate(6deg)'}},
        pop:{'0%':{transform:'scale(0)'},'100%':{transform:'scale(1)'}},
        slideUp:{'0%':{transform:'translateY(16px)',opacity:0},'100%':{transform:'translateY(0)',opacity:1}},
        fadeIn:{'0%':{opacity:0,transform:'translateY(6px)'},'100%':{opacity:1,transform:'translateY(0)'}},
        bounceIn:{'0%':{transform:'scale(0.3)',opacity:0},'60%':{transform:'scale(1.1)'},'100%':{transform:'scale(1)',opacity:1}},
        shimmer:{'0%,100%':{opacity:0.4},'50%':{opacity:1}},
        xpFloat:{'0%':{transform:'translateY(0)',opacity:1},'100%':{transform:'translateY(-80px)',opacity:0}},
        shake:{'0%,100%':{transform:'translateX(0)'},'20%':{transform:'translateX(-8px)'},'40%':{transform:'translateX(8px)'},'60%':{transform:'translateX(-5px)'},'80%':{transform:'translateX(5px)'}},
        glow:{'0%,100%':{textShadow:'0 0 4px #C8860A'},'50%':{textShadow:'0 0 20px #F0C060, 0 0 40px #C8860A'}},
      },
    }
  },
  plugins:[],
}
