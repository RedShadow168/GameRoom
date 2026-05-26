import { useState } from 'react'
import styles from './Games.module.css'

const CHOICES = ['✊','✋','✌️']
const NAMES = ['Pierre','Feuille','Ciseaux']

export default function RPS({ submitScore }) {
  const [scores, setScores] = useState({you:0,cpu:0})
  const [vs, setVs] = useState('')
  const [result, setResult] = useState('')
  const [color, setColor] = useState('var(--muted)')
  const [rounds, setRounds] = useState(0)

  const play = (i) => {
    const ci = Math.floor(Math.random()*3)
    const res = i===ci?'tie':(i-ci+3)%3===1?'win':'lose'
    const newScores = {...scores}
    if(res==='win') newScores.you++
    else if(res==='lose') newScores.cpu++
    setScores(newScores)
    setVs(`${CHOICES[i]} vs ${CHOICES[ci]}`)
    setResult(res==='tie'?'🤝 Égalité !':res==='win'?'🏆 Tu gagnes !':'💀 CPU gagne !')
    setColor(res==='win'?'#5dcaa5':res==='lose'?'#e24b4a':'#c0b8ff')
    const r = rounds+1
    setRounds(r)
    if(r%10===0) submitScore(newScores.you)
  }

  const reset = () => { setScores({you:0,cpu:0}); setVs(''); setResult(''); setRounds(0) }

  return (
    <div className={styles.game}>
      <div className={styles.rpsScore}>Toi {scores.you} — CPU {scores.cpu} · {rounds} manches</div>
      <div className={styles.rpsResult} style={{color}}>{result}</div>
      <div className={styles.rpsChoices}>
        {CHOICES.map((ch,i)=>(
          <button key={i} className={styles.rpsBtn} title={NAMES[i]} onClick={()=>play(i)}>{ch}</button>
        ))}
      </div>
      <div className={styles.rpsVs}>{vs}</div>
      <button className="reset-btn" onClick={reset}>Réinitialiser</button>
    </div>
  )
}
