import { Router } from 'express'
const router = Router()

const BANK = {
  fractions: [
    { id:'f1', q:'What is 1/2 + 1/4?', choices:['3/4','1/6','2/3','1/3'], correct:0, diff:'Easy', xp:10, exp:'Convert to same denominator: 2/4 + 1/4 = 3/4', eth:'½ + ¼ = ?' },
    { id:'f2', q:'Which is larger: 3/5 or 2/3?', choices:['3/5','2/3','Equal','Cannot tell'], correct:1, diff:'Medium', xp:20, exp:'3/5=9/15, 2/3=10/15 — so 2/3 wins!', eth:'3/5 ወይስ 2/3?' },
    { id:'f3', q:'What is 3/4 × 2/5?', choices:['6/20','5/9','6/9','1/2'], correct:0, diff:'Medium', xp:20, exp:'Multiply tops and bottoms: 3×2=6, 4×5=20 → 6/20 = 3/10', eth:'3/4 × 2/5 = ?' },
    { id:'f4', q:'Simplify 12/18', choices:['2/3','3/4','4/6','6/9'], correct:0, diff:'Easy', xp:10, exp:'GCD is 6: 12÷6=2, 18÷6=3 → 2/3', eth:'12/18 ቀለሉ' },
    { id:'f5', q:'Pizza has 8 slices. You eat 3. What fraction remains?', choices:['5/8','3/8','4/8','2/8'], correct:0, diff:'Easy', xp:10, exp:'8-3=5 slices left out of 8 → 5/8', eth:'ፒዛ ፍርፋሪ' },
    { id:'f6', q:'What is 5/6 ÷ 2/3?', choices:['5/4','10/18','3/5','1/2'], correct:0, diff:'Hard', xp:35, exp:'Flip the second: 5/6 × 3/2 = 15/12 = 5/4', eth:'5/6 ÷ 2/3 = ?' },
    { id:'f7', q:'Convert 1 3/4 to an improper fraction', choices:['7/4','5/4','6/4','8/4'], correct:0, diff:'Medium', xp:20, exp:'1×4+3=7, keep 4 → 7/4', eth:'ተሳሳቀ ክፍልፋይ' },
    { id:'f8', q:'What is 2/3 + 3/4?', choices:['17/12','5/7','5/12','8/12'], correct:0, diff:'Hard', xp:35, exp:'LCD=12: 8/12+9/12=17/12', eth:'2/3 + 3/4 = ?' },
    { id:'f9', q:'A recipe needs 2/3 cup sugar. Half the recipe needs?', choices:['1/3','1/6','2/6','1/4'], correct:0, diff:'Medium', xp:20, exp:'2/3 × 1/2 = 2/6 = 1/3', eth:'ግማሽ ቅኝቱ ምን ያህል?' },
    { id:'f10', q:'Order smallest to largest: 1/2, 1/3, 2/5', choices:['1/3, 2/5, 1/2','1/2, 2/5, 1/3','2/5, 1/3, 1/2','1/3, 1/2, 2/5'], correct:0, diff:'Hard', xp:35, exp:'LCD 30: 10/30, 12/30, 15/30 → 1/3, 2/5, 1/2', eth:'ትንሽ ወደ ትልቅ' },
  ],
  multiplication: [
    { id:'m1', q:'What is 7 × 8?', choices:['54','56','63','48'], correct:1, diff:'Easy', xp:10, exp:'7×7=49, add 7 → 56', eth:'7 × 8 = ?' },
    { id:'m2', q:'What is 12 × 15?', choices:['170','180','175','185'], correct:1, diff:'Medium', xp:20, exp:'12×10=120, 12×5=60 → 180', eth:'12 × 15 = ?' },
    { id:'m3', q:'6 rows × 9 students = total students?', choices:['54','45','63','48'], correct:0, diff:'Easy', xp:10, exp:'6×9=54', eth:'ተማሪዎች ቁጥር' },
    { id:'m4', q:'What is 25 × 4?', choices:['90','95','100','80'], correct:2, diff:'Easy', xp:10, exp:'25×4=100 (like 4 quarters)', eth:'25 × 4 = ?' },
    { id:'m5', q:'What is 13²?', choices:['156','169','143','196'], correct:1, diff:'Hard', xp:35, exp:'(10+3)²=100+60+9=169', eth:'13² = ?' },
    { id:'m6', q:'A farmer has 8 rows, 14 teff plants each. Total?', choices:['112','108','116','104'], correct:0, diff:'Medium', xp:20, exp:'8×14=8×10+8×4=80+32=112', eth:'ጤፍ ዘጠና' },
    { id:'m7', q:'What is 9 × 9?', choices:['81','72','90','63'], correct:0, diff:'Easy', xp:10, exp:'9×9=81 (pattern: always sum digits=9)', eth:'9 × 9 = ?' },
    { id:'m8', q:'What is 15 × 15?', choices:['215','225','235','200'], correct:1, diff:'Hard', xp:35, exp:'15²=225', eth:'15 × 15 = ?' },
    { id:'m9', q:'What is 6 × 7 × 2?', choices:['84','72','90','96'], correct:0, diff:'Medium', xp:20, exp:'6×7=42, 42×2=84', eth:'6 × 7 × 2 = ?' },
    { id:'m10', q:'What is 11 × 11?', choices:['111','121','131','122'], correct:1, diff:'Medium', xp:20, exp:'11×11=121', eth:'11 × 11 = ?' },
  ],
  geometry: [
    { id:'g1', q:'Area of a 6m × 4m rectangle?', choices:['10 m²','24 m²','20 m²','48 m²'], correct:1, diff:'Easy', xp:10, exp:'A = l×w = 6×4 = 24 m²', eth:'ስፋት ሌ×ወ' },
    { id:'g2', q:'Degrees in a right angle?', choices:['180°','45°','90°','360°'], correct:2, diff:'Easy', xp:10, exp:'Right angle = 90°', eth:'ቀጥተኛ ማዕዘን' },
    { id:'g3', q:'Perimeter of square with side 5 cm?', choices:['10 cm','20 cm','25 cm','15 cm'], correct:1, diff:'Easy', xp:10, exp:'P = 4×5 = 20 cm', eth:'ፔሪሜትር' },
    { id:'g4', q:'Circumference of circle, radius 7 cm? (π≈3.14)', choices:['21.98 cm','43.96 cm','49 cm','22 cm'], correct:1, diff:'Medium', xp:20, exp:'C=2πr=2×3.14×7=43.96 cm', eth:'ዙሪያ ስሌት' },
    { id:'g5', q:'Triangle with all equal sides?', choices:['Scalene','Isosceles','Equilateral','Right'], correct:2, diff:'Easy', xp:10, exp:'Equilateral = all 3 sides equal', eth:'ሶስት ዘሪ' },
    { id:'g6', q:'Area of triangle: base 8cm, height 5cm?', choices:['20 cm²','40 cm²','13 cm²','16 cm²'], correct:0, diff:'Medium', xp:20, exp:'A = ½×8×5 = 20 cm²', eth:'ሶስት ማዕዘን ስፋት' },
    { id:'g7', q:'Sum of angles in a triangle?', choices:['180°','360°','90°','270°'], correct:0, diff:'Medium', xp:20, exp:'Always 180° in any triangle', eth:'ሶስት ዘሪ ድምር' },
    { id:'g8', q:'Volume of cube with side 3cm?', choices:['9 cm³','27 cm³','18 cm³','12 cm³'], correct:1, diff:'Hard', xp:35, exp:'V = 3³ = 27 cm³', eth:'ኩቤ' },
    { id:'g9', q:'Diameter if radius = 6 cm?', choices:['3 cm','6 cm','12 cm','18 cm'], correct:2, diff:'Easy', xp:10, exp:'d = 2r = 2×6 = 12 cm', eth:'ዲያሜትር' },
    { id:'g10', q:'Area of circle with radius 5cm? (π≈3.14)', choices:['15.7 cm²','78.5 cm²','31.4 cm²','25 cm²'], correct:1, diff:'Hard', xp:35, exp:'A=πr²=3.14×25=78.5 cm²', eth:'ክብ ስፋት' },
  ],
  algebra: [
    { id:'a1', q:'Solve: x + 5 = 12', choices:['x=5','x=7','x=17','x=6'], correct:1, diff:'Easy', xp:10, exp:'Subtract 5: x = 12-5 = 7', eth:'x + 5 = 12' },
    { id:'a2', q:'Solve: 3x = 18', choices:['x=3','x=6','x=15','x=54'], correct:1, diff:'Easy', xp:10, exp:'Divide by 3: x = 18÷3 = 6', eth:'3x = 18' },
    { id:'a3', q:'Solve: 2x + 3 = 11', choices:['x=4','x=7','x=3','x=5'], correct:0, diff:'Medium', xp:20, exp:'2x=8, x=4', eth:'2x + 3 = 11' },
    { id:'a4', q:'Simplify: 3x + 2x', choices:['5x','6x²','5','6x'], correct:0, diff:'Easy', xp:10, exp:'Like terms: (3+2)x = 5x', eth:'ቀለሉ' },
    { id:'a5', q:'If y = 2x + 1, what is y when x = 3?', choices:['7','8','5','9'], correct:0, diff:'Medium', xp:20, exp:'y = 2(3)+1 = 7', eth:'y = ?' },
  ],
  statistics: [
    { id:'s1', q:'Mean of: 4, 6, 8, 10?', choices:['6','7','8','9'], correct:1, diff:'Easy', xp:10, exp:'Sum=28, count=4, mean=28/4=7', eth:'አማካይ' },
    { id:'s2', q:'Median of: 3, 5, 7, 9, 11?', choices:['5','7','9','6'], correct:1, diff:'Easy', xp:10, exp:'Middle of sorted list = 7', eth:'መካከለኛ' },
    { id:'s3', q:'Mode of: 2, 3, 3, 4, 5, 3?', choices:['2','3','4','5'], correct:1, diff:'Easy', xp:10, exp:'Most frequent = 3 (appears 3 times)', eth:'ድግግሞሽ' },
    { id:'s4', q:'Range of: 15, 22, 8, 31, 4?', choices:['27','31','4','23'], correct:0, diff:'Medium', xp:20, exp:'Range = max-min = 31-4 = 27', eth:'ስፋት' },
    { id:'s5', q:'Bag: 3 red, 2 blue balls. P(red)?', choices:['3/5','2/5','1/3','1/2'], correct:0, diff:'Medium', xp:20, exp:'P(red) = 3/5', eth:'ዕድል' },
  ],
}

router.get('/', (_req, res) => {
  res.json({ topics: Object.keys(BANK).map(k => ({ id:k, count:BANK[k].length })) })
})

router.get('/:topic', (req, res) => {
  const pool = BANK[req.params.topic]
  if (!pool) return res.status(404).json({ error: 'Topic not found' })
  const { limit = 10, diff } = req.query
  let qs = diff ? pool.filter(q => q.diff.toLowerCase() === diff.toLowerCase()) : [...pool]
  qs = qs.sort(() => Math.random() - 0.5).slice(0, parseInt(limit))
  res.json({ topic: req.params.topic, questions: qs })
})

router.get('/:topic/game', (req, res) => {
  const pool = BANK[req.params.topic]
  if (!pool) return res.status(404).json({ error: 'Topic not found' })
  // For games return mixed difficulty set
  const easy = pool.filter(q=>q.diff==='Easy').sort(()=>Math.random()-0.5).slice(0,3)
  const med  = pool.filter(q=>q.diff==='Medium').sort(()=>Math.random()-0.5).slice(0,3)
  const hard = pool.filter(q=>q.diff==='Hard').sort(()=>Math.random()-0.5).slice(0,2)
  res.json({ topic: req.params.topic, questions: [...easy,...med,...hard].sort(()=>Math.random()-0.5) })
})

export default router
