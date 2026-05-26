import { useState, useCallback } from 'react'
import styles from './Games.module.css'

const WORDS = ['JAVASCRIPT','ORDINATEUR','CLAVIER','ALGORITHME','NAVIGATEUR','INTERFACE','DEVELOPPEUR','RESEAU','SERVEUR','PROTOCOLE','PROGRAMME','LOGICIEL','COMPILATEUR','VARIABLE','FONCTION','TABLEAU','BOUCLE','CLASSE','OBJET','HERITAGE']
const FIGS = ['🙂','😬','😰','😨','😱','💀']

export default function Hangman({ submitScore }) {
  const newGame = useCallback(() => ({
    word: WORDS[Math.floor(Math.random()*WORDS.length)],
    guessed: new Set(),
    errors: 0,
    done: false,
    won: false,
  }), [])

  const [g, setG] = useState(newGame)

  const guess = (l) => {
    if (g.done || g.guessed.has(l)) return
    setG(prev => {
      const guessed = new Set(prev.guessed); guessed.add(l)
      const errors = prev.word.includes(l) ? prev.errors : prev.errors+1
      const won = prev.word.split('').every(c=>guessed.has(c))
      const done = won || errors >= 5
      if(done && won) submitScore(Math.max(0, (5-errors)*100))
      return { ...prev, guessed, errors, done, won }
    })
  }

  const reset = () => setG(newGame())

  const revealed = g.word.split('').map(l => g.guessed.has(l) ? l : '_')

  return (
    <div className={styles.game}>
      <div className={styles.hangFig}>{FIGS[Math.min(g.errors,5)]}</div>
      <div className={styles.status}>
        {g.won ? '🏆 Bravo !' : g.done ? `💀 Perdu ! Le mot était : ${g.word}` : `Erreurs : ${g.errors}/5`}
      </div>
      <div className={styles.hangWord}>
        {revealed.map((l,i)=><div key={i} className={styles.hangSlot}>{l}</div>)}
      </div>
      <div className={styles.hangKb}>
        {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(l=>(
          <button key={l} className={styles.hangKey} disabled={g.guessed.has(l)||g.done} onClick={()=>guess(l)}>{l}</button>
        ))}
      </div>
      <button className="reset-btn" onClick={reset}>Nouveau mot</button>
    </div>
  )
}
