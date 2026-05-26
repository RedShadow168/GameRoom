import { useState, useEffect, useRef } from 'react'
import styles from './Games.module.css'

function genQ() {
  const ops=['+','-','×','÷']
  const op=ops[Math.floor(Math.random()*ops.length)]
  let a,b,ans
  if(op==='+'){ a=Math.floor(Math.random()*50)+1; b=Math.floor(Math.random()*50)+1; ans=a+b }
  else if(op==='-'){ a=Math.floor(Math.random()*50)+20; b=Math.floor(Math.random()*a)+1; ans=a-b }
  else if(op==='×'){ a=Math.floor(Math.random()*12)+1; b=Math.floor(Math.random()*12)+1; ans=a*b }
  else { b=Math.floor(Math.random()*11)+1; ans=Math.floor(Math.random()*11)+1; a=b*ans }
  const opts=new Set([ans])
  while(opts.size<4) opts.add(ans+Math.floor(Math.random()*20)-10||ans+1)
  return {q:`${a} ${op} ${b} = ?`, ans, opts:[...opts].sort(()=>Math.random()-0.5)}
}

export default function MathRace({ submitScore }) {
  const [q, setQ] = useState(null)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [time, setTime] = useState(60)
  const [status, setStatus] = useState('idle')
  const [flash, setFlash] = useState(null)
  const timerRef = useRef(null)

  const start = () => {
    setQ(genQ()); setScore(0); setStreak(0); setTime(60); setStatus('playing')
    timerRef.current=setInterval(()=>{
      setTime(t=>{ if(t<=1){ clearInterval(timerRef.current); setStatus('done'); return 0 } return t-1 })
    },1000)
  }

  useEffect(()=>()=>clearInterval(timerRef.current),[])

  const answer = (opt) => {
    if(status!=='playing'||!q) return
    const correct = opt===q.ans
    if(correct) {
      const ns=score+10+(streak>=2?5:0); const nk=streak+1
      setScore(ns); setStreak(nk); setFlash('correct')
    } else { setStreak(0); setFlash('wrong') }
    setTimeout(()=>setFlash(null),300)
    if(status==='playing') setQ(genQ())
  }

  useEffect(()=>{ if(status==='done') submitScore(score) },[status])

  if(status==='idle'||status==='done') return (
    <div className={styles.game}>
      {status==='done'&&<div className={styles.mathScoreVal}>{score} pts 🏆</div>}
      <p style={{color:'var(--muted)',fontSize:'0.85rem',margin:'0.5rem 0 1rem',textAlign:'center'}}>60 secondes de calcul mental !</p>
      <button className="btn btn-primary" onClick={start}>{status==='idle'?'▶ Jouer':'🔄 Rejouer'}</button>
    </div>
  )

  return (
    <div className={styles.game} style={{background:flash==='correct'?'rgba(29,158,117,0.1)':flash==='wrong'?'rgba(226,75,74,0.1)':'transparent',borderRadius:12,padding:'1rem',transition:'background 0.2s'}}>
      <div style={{display:'flex',gap:'20px',marginBottom:'0.5rem',justifyContent:'center'}}>
        <span className={styles.mathTimer}>⏱ {time}s</span>
        <span style={{fontSize:'0.82rem',fontWeight:700,color:'var(--accent)'}}>Score : {score}</span>
        {streak>1&&<span style={{fontSize:'0.82rem',color:'var(--amber)'}}>🔥 x{streak}</span>}
      </div>
      <div className={styles.mathQ}>{q?.q}</div>
      <div className={styles.mathOpts}>
        {q?.opts.map((o,i)=>(
          <button key={i} className={styles.mathOpt} onClick={()=>answer(o)}>{o}</button>
        ))}
      </div>
    </div>
  )
}
