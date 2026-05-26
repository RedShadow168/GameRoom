import { useState } from 'react'
import styles from './Games.module.css'

const SIZE = 10
const SHIPS = [5, 4, 3, 3, 2]

function emptyGrid() { return Array.from({length:SIZE},()=>Array(SIZE).fill(0)) }

function placeShipsRandom() {
  const grid = emptyGrid()
  for (const len of SHIPS) {
    let placed = false
    while (!placed) {
      const horiz = Math.random() > 0.5
      const r = Math.floor(Math.random() * (horiz ? SIZE : SIZE - len))
      const c = Math.floor(Math.random() * (horiz ? SIZE - len : SIZE))
      let ok = true
      for (let i = 0; i < len; i++) {
        const nr = horiz ? r : r + i
        const nc = horiz ? c + i : c
        if (grid[nr][nc]) { ok = false; break }
      }
      if (ok) {
        for (let i = 0; i < len; i++) {
          const nr = horiz ? r : r + i
          const nc = horiz ? c + i : c
          grid[nr][nc] = 1
        }
        placed = true
      }
    }
  }
  return grid
}

export default function Battleship({ pseudo, players, state, pushState }) {
  const [phase, setPhase] = useState('place') // place | play
  const myIndex = players.indexOf(pseudo)
  const isMulti = players.length >= 2

  const myKey = `ships_${myIndex}`
  const myShots = state[`shots_${myIndex}`] || emptyGrid()
  const oppKey = myIndex === 0 ? 1 : 0
  const oppShips = state[`ships_${oppKey}`] || null
  const turn = state.turn || 0
  const winner = state.winner || null
  const myShips = state[myKey] || null

  const ready = () => {
    const ships = placeShipsRandom()
    const newState = { ...state, [myKey]: ships }
    if (newState.ships_0 && newState.ships_1) newState.phase = 'play'
    pushState(newState)
    setPhase('play')
  }

  const shoot = (r, c) => {
    if (winner || turn !== myIndex || myShots[r][c] !== 0) return
    if (!oppShips) return
    const ns = myShots.map(row=>[...row])
    ns[r][c] = oppShips[r][c] ? 2 : 1
    const hits = ns.flat().filter(v=>v===2).length
    const totalShip = SHIPS.reduce((a,b)=>a+b,0)
    const won = hits >= totalShip
    pushState({
      ...state,
      [`shots_${myIndex}`]: ns,
      turn: won ? turn : (turn === 0 ? 1 : 0),
      winner: won ? pseudo : null
    })
  }

  const reset = () => pushState({ turn: 0, winner: null })

  const myReady = !!myShips
  const oppReady = !!oppShips

  if (winner) return (
    <div className={styles.game}>
      <div className={styles.status}>🏆 {winner} gagne !</div>
      <button className="reset-btn" onClick={reset}>Rejouer</button>
    </div>
  )

  if (!myReady) return (
    <div className={styles.game}>
      <div className={styles.status}>Place ta flotte !</div>
      <p style={{color:'var(--muted)',fontSize:'0.85rem',marginBottom:'1rem',textAlign:'center'}}>Placement aléatoire automatique</p>
      <button className="btn btn-primary" onClick={ready}>🚢 Placer mes navires</button>
    </div>
  )

  if (isMulti && !oppReady) return (
    <div className={styles.game}>
      <div className={styles.status}>⏳ En attente que l&apos;adversaire place sa flotte…</div>
    </div>
  )

  const myTurn = !isMulti || turn === myIndex

  return (
    <div className={styles.game}>
      <div className={styles.playersRow}>
        <span className={`chip ${turn===0&&!winner?'active':''}`}>{players[0]||'J1'}</span>
        <span className={styles.vs}>vs</span>
        <span className={`chip ${turn===1&&!winner?'active':''}`}>{players[1]||'J2'}</span>
      </div>
      <div className={styles.status}>
        {myTurn ? '🎯 À toi de tirer !' : '⏳ Tour de l\'adversaire…'}
      </div>
      <p style={{fontSize:'0.78rem',color:'var(--muted)',marginBottom:'0.5rem'}}>Grille adverse (clique pour tirer)</p>
      <div className={styles.battleGrid} style={{gridTemplateColumns:`repeat(${SIZE},1fr)`}}>
        {myShots.map((row,r)=>row.map((v,c)=>(
          <div key={`${r}${c}`}
            className={`${styles.battleCell} ${v===2?styles.battleHit:v===1?styles.battleMiss:''}`}
            onClick={()=>shoot(r,c)}>
            {v===2?'💥':v===1?'·':''}
          </div>
        )))}
      </div>
      <p style={{fontSize:'0.78rem',color:'var(--muted)',margin:'0.75rem 0 0.5rem'}}>Ta flotte</p>
      <div className={styles.battleGrid} style={{gridTemplateColumns:`repeat(${SIZE},1fr)`}}>
        {myShips.map((row,r)=>row.map((v,c)=>(
          <div key={`${r}${c}`} className={`${styles.battleCell} ${v?styles.battleShip:''}`}>
            {v?'🚢':''}
          </div>
        )))}
      </div>
      <button className="reset-btn" onClick={reset}>Nouvelle partie</button>
    </div>
  )
}
