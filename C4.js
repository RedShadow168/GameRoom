import { useState, useEffect } from 'react'
import styles from './Games.module.css'

const EMOJIS = ['🐶','🐱','🦊','🐻','🐼','🦁','🐯','🐸','🦋','🐙','🦄','🌟','🍕','🎮','🎸','🚀']

function makeCards() {
  const pairs = [...EMOJIS,...EMOJIS].sort(()=>Math.random()-0.5)
  return pairs.map((e,i)=>({id:i,emoji:e,flipped:false,matched:false}))
}

export default function Memory({ submitScore }) {
  const [cards, setCards] = useState(makeCards)
  const [flipped, setFlipped] = useState([])
  const [moves, setMoves] = useState(0)
  const [locked, setLocked] = useState(false)
  const [done, setDone] = useState(false)

  const flip = (id) => {
    if (locked || flipped.includes(id) || cards.find(c=>c.id===id)?.matched) return
    const nf = [...flipped, id]
    setFlipped(nf)
    if (nf.length === 2) {
      setMoves(m=>m+1)
      setLocked(true)
      const [a,b] = nf.map(fid=>cards.find(c=>c.id===fid))
      setTimeout(() => {
        if(a.emoji===b.emoji) {
          setCards(prev=>{
            const nc=prev.map(c=>nf.includes(c.id)?{...c,matched:true}:c)
            const allDone=nc.every(c=>c.matched)
            if(allDone){ setDone(true); submitScore(Math.max(100,1000-moves*10)) }
            return nc
          })
        }
        setFlipped([]); setLocked(false)
      }, 700)
    }
  }

  const reset = () => { setCards(makeCards()); setFlipped([]); setMoves(0); setLocked(false); setDone(false) }

  const cols = 8

  return (
    <div className={styles.game}>
      <div className={styles.status}>{done?`🏆 Terminé en ${moves} coups !`:`Coups : ${moves}`}</div>
      <div className={styles.memGrid} style={{gridTemplateColumns:`repeat(${cols},1fr)`,width:`min(${cols*56}px, 90vw)`}}>
        {cards.map(c=>{
          const show = flipped.includes(c.id)||c.matched
          return (
            <div key={c.id} className={`${styles.memCard} ${show?styles.memFlipped:''} ${c.matched?styles.memMatched:''}`}
              style={{fontSize:show?'1.6rem':'0'}} onClick={()=>flip(c.id)}>
              {show?c.emoji:''}
            </div>
          )
        })}
      </div>
      <button className="reset-btn" onClick={reset}>Nouvelle partie</button>
    </div>
  )
}
