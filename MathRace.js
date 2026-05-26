import { useState } from 'react'
import styles from './Games.module.css'

const QUESTIONS = [
  {q:'Capitale du Japon ?',opts:['Osaka','Tokyo','Kyoto','Hiroshima'],a:1},
  {q:'Côtés d\'un hexagone ?',opts:['5','6','7','8'],a:1},
  {q:'Qui a peint la Joconde ?',opts:['Michel-Ange','Raphaël','Léonard de Vinci','Botticelli'],a:2},
  {q:'Année du premier pas sur la Lune ?',opts:['1967','1968','1969','1970'],a:2},
  {q:'Plus grand océan ?',opts:['Atlantique','Indien','Arctique','Pacifique'],a:3},
  {q:'Planètes dans le système solaire ?',opts:['7','8','9','10'],a:1},
  {q:'Formule chimique de l\'eau ?',opts:['CO2','H2O','O2','NaCl'],a:1},
  {q:'Où se trouve le Machu Picchu ?',opts:['Chili','Bolivie','Pérou','Colombie'],a:2},
  {q:'Auteur des Misérables ?',opts:['Zola','Dumas','Hugo','Balzac'],a:2},
  {q:'17 × 13 = ?',opts:['211','221','201','231'],a:1},
  {q:'Quel animal est le plus rapide ?',opts:['Lion','Guépard','Faucon','Dauphin'],a:1},
  {q:'Quelle est la monnaie du Japon ?',opts:['Won','Yuan','Yen','Baht'],a:2},
  {q:'Qui a écrit Hamlet ?',opts:['Molière','Racine','Shakespeare','Cervantes'],a:2},
  {q:'Combien d\'os dans le corps humain ?',opts:['186','206','226','246'],a:1},
  {q:'Quelle planète est la plus grande ?',opts:['Saturne','Neptune','Jupiter','Uranus'],a:2},
]

export default function Quiz({ submitScore }) {
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [chosen, setChosen] = useState(null)
  const [done, setDone] = useState(false)

  const answer = (i) => {
    if (chosen !== null) return
    setChosen(i)
    const correct = i === QUESTIONS[idx].a
    const ns = correct ? score+1 : score
    if(correct) setScore(ns)
    setTimeout(() => {
      if(idx+1 >= QUESTIONS.length) { setDone(true); submitScore(ns*100) }
      else { setIdx(idx+1); setChosen(null) }
    }, 900)
  }

  const reset = () => { setIdx(0); setScore(0); setChosen(null); setDone(false) }

  if (done) return (
    <div className={styles.game}>
      <div className={styles.status} style={{fontSize:'1.4rem'}}>Score : {score}/{QUESTIONS.length} 🏆</div>
      <p style={{color:'var(--muted)',fontSize:'0.85rem',margin:'0.5rem 0 1rem'}}>
        {score===QUESTIONS.length?'Parfait ! 🎉':score>=10?'Très bien !':score>=7?'Pas mal !':'Réessaie !'}
      </p>
      <button className="btn btn-primary" onClick={reset}>Rejouer</button>
    </div>
  )

  const q = QUESTIONS[idx]
  return (
    <div className={styles.game}>
      <div className={styles.quizScore}>Question {idx+1}/{QUESTIONS.length} · Score : {score}</div>
      <div className={styles.quizQ}>{q.q}</div>
      <div className={styles.quizOpts}>
        {q.opts.map((o,i)=>(
          <button key={i} className={`${styles.quizOpt} ${chosen!==null?(i===q.a?styles.quizCorrect:i===chosen?styles.quizWrong:''):''}`}
            disabled={chosen!==null} onClick={()=>answer(i)}>{o}</button>
        ))}
      </div>
    </div>
  )
}
