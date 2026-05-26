import styles from './Games.module.css'

const ROWS = 6, COLS = 7

function checkWin(board, r, c, t) {
  const dirs = [[0,1],[1,0],[1,1],[1,-1]]
  return dirs.some(([dr,dc]) => {
    let cnt = 1
    for (const s of [1,-1]) { let nr=r+dr*s, nc=c+dc*s; while(nr>=0&&nr<ROWS&&nc>=0&&nc<COLS&&board[nr][nc]===t){cnt++;nr+=dr*s;nc+=dc*s} }
    return cnt >= 4
  })
}

const EMPTY = () => Array.from({length:ROWS},()=>Array(COLS).fill(0))

export default function C4({ pseudo, players, state, pushState }) {
  const board = state.board || EMPTY()
  const turn = state.turn || 1
  const winner = state.winner || null
  const myIndex = players.indexOf(pseudo)
  const isMulti = players.length >= 2
  const myToken = myIndex === 0 ? 1 : myIndex === 1 ? 2 : null
  const myTurn = !isMulti || turn === myToken

  const drop = (c) => {
    if (winner || !myTurn) return
    for (let r = ROWS-1; r >= 0; r--) {
      if (!board[r][c]) {
        const nb = board.map(row=>[...row])
        nb[r][c] = turn
        const won = checkWin(nb, r, c, turn)
        const full = nb[0].every((_,cc)=>nb[0][cc]!==0)
        pushState({
          board: nb,
          turn: turn===1 ? 2 : 1,
          winner: won ? (turn===1?'red':'yellow') : full ? 'draw' : null
        })
        return
      }
    }
  }

  const reset = () => pushState({ board: EMPTY(), turn: 1, winner: null })

  return (
    <div className={styles.game}>
      <div className={styles.playersRow}>
        <span className={`chip ${turn===1&&!winner?'active':''}`}>🔴 {players[0]||'J1'}</span>
        <span className={styles.vs}>vs</span>
        <span className={`chip ${turn===2&&!winner?'active':''}`}>🟡 {players[1]||'J2'}</span>
      </div>
      <div className={styles.status}>
        {winner==='draw'?'🤝 Match nul !':winner?`🏆 ${winner==='red'?'🔴':'🟡'} gagne !`:isMulti&&!myTurn?'⏳ Tour de l\'adversaire…':turn===1?'🔴 Tour des rouges':'🟡 Tour des jaunes'}
      </div>
      <div className={styles.c4Board}>
        {Array.from({length:COLS},(_,c)=>(
          <div key={c} className={styles.c4Col} onClick={()=>drop(c)}>
            {Array.from({length:ROWS},(_,r)=>(
              <div key={r} className={`${styles.c4Cell} ${board[r][c]===1?styles.c4Red:board[r][c]===2?styles.c4Yellow:''}`}/>
            ))}
          </div>
        ))}
      </div>
      {isMulti && players.length < 2 && <p style={{color:'var(--muted)',fontSize:'0.85rem',marginTop:'1rem'}}>En attente d&apos;un adversaire…</p>}
      <button className="reset-btn" onClick={reset}>Nouvelle partie</button>
    </div>
  )
}
