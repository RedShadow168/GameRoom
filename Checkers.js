import { useState } from 'react'
import styles from './Games.module.css'

const WORDS = ['CHIEN','MAISON','JARDIN','SOLEIL','OISEAU','CHEMIN','FLEUR','NUAGE','RIVIERE','FORET','BRIQUE','CRAYON','PLUME','TABLE','CHAISE','LAMPE','LIVRE','PORTE','FENETRE','ETOILE']
const WORD_LEN = 5
const MAX_TRIES = 6
const ROWS_KB = [['A','Z','E','R','T','Y','U','I','O','P'],['Q','S','D','F','G','H','J','K','L','M'],['ENTER','W','X','C','V','B','N','←']]

function getWords5() { return WORDS.filter(w=>w.length===WORD_LEN) }

export default function Wordle({ submitScore }) {
  const [target] = useState(()=>{ const w=getWords5(); return w[Math.floor(Math.random()*w.length)] })
  const [guesses, setGuesses] = useState([])
  const [current, setCurrent] = useState('')
  const [done, setDone] = useState(false)
  const [msg, setMsg] = useState('')

  const won = guesses.some(g=>g.every(l=>l.state==='correct'))

  const evaluate = (word) => {
    const result = []
    const targetArr = target.split('')
    const used = Array(WORD_LEN).fill(false)
    // first pass: correct
    word.split('').forEach((l,i)=>{ if(l===targetArr[i]){ result[i]={l,state:'correct'}; used[i]=true } })
    // second pass: present/absent
    word.split('').forEach((l,i)=>{
      if(result[i]) return
      const fi = targetArr.findIndex((t,ti)=>t===l&&!used[ti])
      if(fi!==-1){ result[i]={l,state:'present'}; used[fi]=true } else result[i]={l,state:'absent'}
    })
    return result
  }

  const submit = () => {
    if(current.length!==WORD_LEN) { setMsg('Mot de 5 lettres requis'); setTimeout(()=>setMsg(''),1500); return }
    const evaled = evaluate(current)
    const ng = [...guesses, evaled]
    setGuesses(ng)
    setCurrent('')
    const isWon = evaled.every(l=>l.state==='correct')
    if(isWon) { setDone(true); submitScore((MAX_TRIES-ng.length+1)*200); setMsg('🏆 Bravo !') }
    else if(ng.length>=MAX_TRIES) { setDone(true); setMsg(`Le mot était : ${target}`) }
  }

  const key = (k) => {
    if(done) return
    if(k==='←') setCurrent(p=>p.slice(0,-1))
    else if(k==='ENTER') submit()
    else if(current.length<WORD_LEN) setCurrent(p=>p+k)
  }

  // Build letter states for keyboard
  const letterStates = {}
  guesses.flat().forEach(({l,state})=>{ if(!letterStates[l]||state==='correct'||(state==='present'&&letterStates[l]==='absent')) letterStates[l]=state })

  const stateClass = s => s==='correct'?styles.wordleCorrect:s==='present'?styles.wordlePresent:s==='absent'?styles.wordleAbsent:''

  return (
    <div className={styles.game}>
      <div className={styles.status}>{msg||'Devine le mot de 5 lettres'}</div>
      <div className={styles.wordleGrid}>
        {Array.from({length:MAX_TRIES},(_,row)=>(
          <div key={row} className={styles.wordleRow}>
            {Array.from({length:WORD_LEN},(_,col)=>{
              const g = guesses[row]
              const l = g ? g[col] : null
              const cur = !g && row===guesses.length ? current[col]||'' : null
              return (
                <div key={col} className={`${styles.wordleTile} ${l?stateClass(l.state):''}`} style={{color:l?'#fff':cur?'var(--text)':''}}>
                  {l?l.l:cur||''}
                </div>
              )
            })}
          </div>
        ))}
      </div>
      <div className={styles.wordleKb}>
        {ROWS_KB.map((row,ri)=>(
          <div key={ri} className={styles.wordleKbRow}>
            {row.map(k=>(
              <button key={k} className={`${styles.wordleKey} ${letterStates[k]?stateClass(letterStates[k].replace('wordle','wordleKey')):''}
                ${k==='ENTER'||k==='←'?styles.wordleKeyWide:''}`}
                style={{padding:k==='ENTER'||k==='←'?'6px 10px':'6px',minWidth:k==='ENTER'||k==='←'?'50px':'30px', ...(letterStates[k]==='correct'?{background:'#1d9e75',borderColor:'#1d9e75'}:letterStates[k]==='present'?{background:'#ef9f27',borderColor:'#ef9f27'}:letterStates[k]==='absent'?{background:'#2a2a3e',borderColor:'#2a2a3e',color:'#666'}:{})}}
                onClick={()=>key(k)}>{k}</button>
            ))}
          </div>
        ))}
      </div>
      {done&&<button className="reset-btn" style={{marginTop:'0.75rem'}} onClick={()=>window.location.reload()}>Nouveau mot</button>}
    </div>
  )
}
