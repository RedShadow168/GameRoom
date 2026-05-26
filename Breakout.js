import { useEffect, useRef, useState } from 'react'
import styles from './Games.module.css'

const CELL = 20, COLS = 20, ROWS = 20
const SPEED = 130

export default function Snake({ submitScore }) {
  const canvasRef = useRef(null)
  const stateRef = useRef(null)
  const loopRef = useRef(null)
  const [score, setScore] = useState(0)
  const [status, setStatus] = useState('idle') // idle | playing | dead

  const initState = () => ({
    snake: [{x:10,y:10},{x:9,y:10},{x:8,y:10}],
    dir: {x:1,y:0},
    next: {x:1,y:0},
    food: randomFood([{x:10,y:10}]),
    score: 0,
    alive: true,
  })

  function randomFood(snake) {
    let f
    do { f={x:Math.floor(Math.random()*COLS),y:Math.floor(Math.random()*ROWS)} }
    while(snake.some(s=>s.x===f.x&&s.y===f.y))
    return f
  }

  const draw = (s) => {
    const cv = canvasRef.current; if(!cv) return
    const ctx = cv.getContext('2d')
    ctx.fillStyle = '#0a0a14'; ctx.fillRect(0,0,cv.width,cv.height)
    // food
    ctx.fillStyle = '#ef9f27'
    ctx.beginPath(); ctx.arc((s.food.x+0.5)*CELL,(s.food.y+0.5)*CELL,CELL/2-2,0,Math.PI*2); ctx.fill()
    // snake
    s.snake.forEach((seg,i) => {
      ctx.fillStyle = i===0?'#7c6fef':'#5a4fd4'
      ctx.beginPath()
      ctx.roundRect(seg.x*CELL+1,seg.y*CELL+1,CELL-2,CELL-2,4)
      ctx.fill()
    })
  }

  const step = () => {
    const s = stateRef.current; if(!s||!s.alive) return
    s.dir = s.next
    const head = {x:s.snake[0].x+s.dir.x, y:s.snake[0].y+s.dir.y}
    if(head.x<0||head.x>=COLS||head.y<0||head.y>=ROWS||s.snake.some(seg=>seg.x===head.x&&seg.y===head.y)) {
      s.alive=false; setStatus('dead'); submitScore(s.score); return
    }
    s.snake.unshift(head)
    if(head.x===s.food.x&&head.y===s.food.y) {
      s.score++; s.food=randomFood(s.snake); setScore(s.score)
    } else { s.snake.pop() }
    draw(s)
  }

  const start = () => {
    clearInterval(loopRef.current)
    stateRef.current = initState()
    setScore(0); setStatus('playing')
    draw(stateRef.current)
    loopRef.current = setInterval(step, SPEED)
  }

  useEffect(() => {
    const handler = (e) => {
      if(!stateRef.current) return
      const map = {ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}}
      const d = map[e.key]; if(!d) return
      const cur = stateRef.current.dir
      if(d.x===-cur.x&&d.y===-cur.y) return
      stateRef.current.next = d
      e.preventDefault()
    }
    window.addEventListener('keydown', handler)
    return () => { window.removeEventListener('keydown', handler); clearInterval(loopRef.current) }
  }, [])

  const W = COLS*CELL, H = ROWS*CELL

  const dpad = (dir) => {
    if(!stateRef.current) return
    const map = {up:{x:0,y:-1},down:{x:0,y:1},left:{x:-1,y:0},right:{x:1,y:0}}
    const d = map[dir], cur = stateRef.current.dir
    if(d.x===-cur.x&&d.y===-cur.y) return
    stateRef.current.next = d
  }

  return (
    <div className={styles.game}>
      <div className={styles.status}>Score : {score}</div>
      <div className={styles.snakeWrap}>
        <canvas ref={canvasRef} width={W} height={H} className={styles.snakeCanvas}/>
        {status!=='playing'&&(
          <div className={styles.snakeOverlay}>
            {status==='dead'&&<p style={{fontSize:'1.1rem',fontWeight:700}}>💀 Game Over — {score} pts</p>}
            <button className="btn btn-primary" onClick={start}>{status==='idle'?'▶ Jouer':'🔄 Rejouer'}</button>
          </div>
        )}
      </div>
      {/* Mobile D-pad */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,44px)',gap:4,marginTop:'0.75rem'}}>
        {[['','up','▲'],['◀','left',''],['','',''],['','down','▼'],['▶','right','']].map(([,dir,label],i)=>
          dir?<button key={i} style={{background:'var(--bg3)',border:'1px solid var(--border)',borderRadius:8,width:44,height:44,fontSize:'1.1rem',color:'var(--text)'}} onPointerDown={()=>dpad(dir)}>{label}</button>:<div key={i}/>
        )}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,44px)',gap:4}}>
        <div/><button style={{background:'var(--bg3)',border:'1px solid var(--border)',borderRadius:8,width:44,height:44,fontSize:'1.1rem',color:'var(--text)'}} onPointerDown={()=>dpad('up')}>▲</button><div/>
        <button style={{background:'var(--bg3)',border:'1px solid var(--border)',borderRadius:8,width:44,height:44,fontSize:'1.1rem',color:'var(--text)'}} onPointerDown={()=>dpad('left')}>◀</button><div/>
        <button style={{background:'var(--bg3)',border:'1px solid var(--border)',borderRadius:8,width:44,height:44,fontSize:'1.1rem',color:'var(--text)'}} onPointerDown={()=>dpad('right')}>▶</button>
        <div/><button style={{background:'var(--bg3)',border:'1px solid var(--border)',borderRadius:8,width:44,height:44,fontSize:'1.1rem',color:'var(--text)'}} onPointerDown={()=>dpad('down')}>▼</button><div/>
      </div>
    </div>
  )
}
