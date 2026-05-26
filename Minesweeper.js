import styles from './Games.module.css'
const SIZE = 9
const EMPTY = () => Array.from({length:SIZE},()=>Array(SIZE).fill(0))

export default function Go({ pseudo, players, state, pushState }) {
  const board = state.board || EMPTY()
  const turn = state.turn || 1
  const winner = state.winner || null
  const passes = state.passes || 0
  const myIndex = players.indexOf(pseudo)
  const isMulti = players.length >= 2
  const myColor = myIndex===0?1:myIndex===1?2:null
  const myTurn = !isMulti || turn===myColor

  const place = (r, c) => {
    if (winner||board[r][c]||!myTurn) return
    const nb = board.map(row=>[...row]); nb[r][c]=turn
    pushState({ board:nb, turn:turn===1?2:1, winner:null, passes:0 })
  }

  const pass = () => {
    if (passes+1 >= 2) { pushState({ ...state, winner:'draw', passes:passes+1 }); return }
    pushState({ board, turn:turn===1?2:1, winner:null, passes:passes+1 })
  }

  const reset = () => pushState({ board:EMPTY(), turn:1, winner:null, passes:0 })

  return (
    <div className={styles.game}>
      <div className={styles.playersRow}>
        <span className={`chip ${turn===1&&!winner?'active':''}`}>⚫ {players[0]||'J1'}</span>
        <span className={styles.vs}>vs</span>
        <span className={`chip ${turn===2&&!winner?'active':''}`}>⚪ {players[1]||'J2'}</span>
      </div>
      <div className={styles.status}>
        {winner?'🏆 Partie terminée (2 passes)':isMulti&&!myTurn?'⏳ Tour de l\'adversaire…':turn===1?'⚫ Tour des noirs':'⚪ Tour des blancs'}
      </div>
      <div className={styles.goBoard} style={{gridTemplateColumns:`repeat(${SIZE}, 30px)`}}>
        {board.map((row,r)=>row.map((v,c)=>(
          <div key={`${r}${c}`} className={styles.goCell} onClick={()=>place(r,c)}>
            {v!==0 && <div className={`${styles.goStone} ${v===1?styles.goBlack:styles.goWhite}`}/>}
          </div>
        )))}
      </div>
      <div style={{display:'flex',gap:'10px',marginTop:'0.5rem'}}>
        {myTurn&&!winner&&<button className="reset-btn" onClick={pass}>Passer</button>}
        <button className="reset-btn" onClick={reset}>Nouvelle partie</button>
      </div>
      {isMulti&&players.length<2&&<p style={{color:'var(--muted)',fontSize:'0.85rem',marginTop:'1rem'}}>En attente d&apos;un adversaire…</p>}
    </div>
  )
}
