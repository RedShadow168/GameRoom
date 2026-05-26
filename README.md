import { useState, useRef, useEffect } from 'react'
import styles from './Games.module.css'

const TEXTS = [
  "Le soleil se couche sur la montagne et le ciel devient rouge.",
  "La programmation est l'art de dire à un ordinateur ce qu'il doit faire.",
  "Les jeux vidéo sont une forme d'art qui combine musique, images et interactivité.",
  "Chaque jour est une nouvelle occasion d'apprendre quelque chose de fascinant.",
  "Le chat dort tranquillement sur le canapé pendant que la pluie tombe dehors.",
]

export default function TypeRace({ submitScore }) {
  const [text] = useState(()=>TEXTS[Math.floor(Math.random()*TEXTS.length)])
  const [typed, setTyped] = useState('')
  const [status, setStatus] = useState('idle') // idle|playing|done
  const [startTime, setStartTime] = useState(null)
  const [wpm, setWpm] = useState(0)
  const [accuracy, setAccuracy] = useState(100)
  const inputRef = useRef(null)

  const handleChange = (e) => {
    const val = e.target.value
    if(status==='idle') { setStatus('playing'); setStartTime(Date.now()) }
    if(val.length > text.length) return
    setTyped(val)
    // accuracy
    let correct=0
    val.split('').forEach((c,i)=>{ if(c===text[i]) correct++ })
    setAccuracy(val.length?Math.round(correct/val.length*100):100)
    // wpm
    if(startTime) {
      const mins=(Date.now()-startTime)/60000
      const words=val.split(' ').length
      setWpm(mins>0?Math.round(words/mins):0)
    }
    if(val===text) {
      setStatus('done')
      const finalWpm=Math.round(text.split(' ').length/((Date.now()-startTime)/60000))
      submitScore(finalWpm)
    }
  }

  const reset = () => { setTyped(''); setStatus('idle'); setStartTime(null); setWpm(0); setAccuracy(100); inputRef.current?.focus() }

  const chars = text.split('').map((c,i)=>{
    let cls=styles.typePending
    if(i<typed.length) cls=typed[i]===c?styles.typeCorrect:styles.typeWrong
    else if(i===typed.length) cls='' // cursor
    return <span key={i} className={cls} style={i===typed.length?{borderLeft:'2px solid var(--accent)'}:{}}>{c}</span>
  })

  return (
    <div className={styles.game} style={{alignItems:'flex-start',maxWidth:520}}>
      <div className={styles.typeStats} style={{marginBottom:'0.5rem',alignSelf:'center'}}>
        <span>⌨️ <span className={styles.typeStatVal}>{wpm}</span> mots/min</span>
        <span>✅ <span className={styles.typeStatVal}>{accuracy}%</span></span>
        <span>📝 <span className={styles.typeStatVal}>{typed.length}/{text.length}</span></span>
      </div>
      {status==='done'&&<div className={styles.status} style={{alignSelf:'center'}}>🏆 Fini ! {wpm} mots/min</div>}
      <div className={styles.typeText}>{chars}</div>
      <input
        ref={inputRef}
        className={`input ${styles.typeInput}`}
        value={typed}
        onChange={handleChange}
        disabled={status==='done'}
        placeholder="Commence à taper ici..."
        autoComplete="off" autoCorrect="off" spellCheck={false}
      />
      <button className="reset-btn" style={{alignSelf:'center'}} onClick={reset}>Réinitialiser</button>
    </div>
  )
}
