import { useState } from 'react'
import styles from './Games.module.css'

const ROWS=9, COLS=9, MINES=10
const COLORS = ['','#6ee7f7','#6ee77c','#f7c86e','#f76e6e','#c86ef7','#6ef7e7','#f76ec8','#aaa']

function makeGrid(firstR, firstC) {
  const mines = new Set()
  while(mines.size < MINES) {
    const m = Math.floor(Math.random()*ROWS*COLS)
    const r=Math.floor(m/COLS), c=m%COLS
    if(Math.abs(r-firstR)<=1&&Math.abs(c-firstC)<=1) continue
    mines.add(m)
  }
  return Array.from({length:ROWS},(_,r)=>Array.from({length:COLS},(_,c)=>({
    mine: mines.has(r*COLS+c), revealed:false, flagged:false,
    adj: 0,
  })))
}

function countAdj(grid) {
  for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++) {
    if(grid[r][c].mine) continue
    let cnt=0
    for(let dr=-1;dr<=1;dr++) for(let dc=-1;dc<=1;dc++) {
      const nr=r+dr,nc=c+dc
      if(nr>=0&&nr<ROWS&&nc>=0&&nc<COLS&&grid[nr][nc].mine) cnt++
    }
    grid[r][c].adj=cnt
  }
  return grid
}

function reveal(grid, r, c) {
  if(r<0||r>=ROWS||c<0||c>=COLS||grid[r][c].revealed||grid[r][c].flagged) return
  grid[r][c].revealed=true
  if(grid[r][c].adj===0&&!grid[r][c].mine) {
    for(let dr=-1;dr<=1;dr++) for(let dc=-1;dc<=1;dc++) reveal(grid,r+dr,c+dc)
  }
}

export default function Minesweeper({ submitScore }) {
  const [grid, setGrid] = useState(null)
  const [status, setStatus] = useState('idle') // idle|playing|won|dead
  const [flags, setFlags] = useState(0)

  const click = (r,c) => {
    if(status==='won'||status==='dead') return
    let g = grid
    if(!g) {
      g = countAdj(makeGrid(r,c))
      setStatus('playing')
    }
    const ng = g.map(row=>row.map(cell=>({...cell})))
    if(ng[r][c].flagged||ng[r][c].revealed) return
    if(ng[r][c].mine) {
      ng.forEach(row=>row.forEach(cell=>{ if(cell.mine) cell.revealed=true }))
      setGrid(ng); setStatus('dead'); return
    }
    reveal(ng,r,c)
    const won = ng.flat().filter(cell=>!cell.mine).every(cell=>cell.revealed)
    setGrid(ng)
    if(won) { setStatus('won'); submitScore(500) }
  }

  const rightClick = (e,r,c) => {
    e.preventDefault()
    if(!grid||status==='won'||status==='dead') return
    const ng = grid.map(row=>row.map(cell=>({...cell})))
    if(ng[r][c].revealed) return
    ng[r][c].flagged=!ng[r][c].flagged
    setFlags(f=>ng[r][c].flagged?f+1:f-1)
    setGrid(ng)
  }

  const reset = () => { setGrid(null); setStatus('idle'); setFlags(0) }

  const g = grid || Array.from({length:ROWS},()=>Array.from({length:COLS},()=>({mine:false,revealed:false,flagged:false,adj:0})))

  return (
    <div className={styles.game}>
      <div className={styles.status}>
        {status==='won'?'🏆 Gagné !':status==='dead'?'💥 Boom ! Perdu…':`💣 ${MINES-flags} restantes`}
      </div>
      <div className={styles.mineGrid} style={{gridTemplateColumns:`repeat(${COLS},1fr)`}}>
        {g.map((row,r)=>row.map((cell,c)=>{
          let content='', cls=styles.mineCell
          if(cell.revealed) {
            cls+=' '+styles.mineRevealed
            if(cell.mine) { content='💣'; cls+=' '+styles.mineBomb }
            else if(cell.adj>0) content=<span style={{color:COLORS[cell.adj]}}>{cell.adj}</span>
          } else if(cell.flagged) { content='🚩'; cls+=' '+styles.mineFlagged }
          return <div key={`${r}${c}`} className={cls} onClick={()=>click(r,c)} onContextMenu={e=>rightClick(e,r,c)}>{content}</div>
        }))}
      </div>
      <p style={{fontSize:'0.75rem',color:'var(--muted)',marginTop:'0.5rem'}}>Clic droit = drapeau</p>
      <button className="reset-btn" onClick={reset}>Nouvelle partie</button>
    </div>
  )
}
