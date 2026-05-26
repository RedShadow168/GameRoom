import styles from './Games.module.css'
const WINS = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]

export default function TTT({ pseudo, players, state, pushState }) {
  const board = state.board || Array(9).fill('')
  const turn = state.turn || 'X'
  const winner = state.winner || null
  const myIndex = players.indexOf(pseudo)
  const isMulti = players.length >= 2
  const myMark = myIndex===0?'X':myIndex===1?'O':null
  const myTurn = !isMulti || turn===myMark

  const click = (i) => {
    if (winner||board[i]||!myTurn) return
    const nb = [...board]; nb[i]=turn
    const won = WINS.find(([a,b,c])=>nb[a]&&nb[a]===nb[b]&&nb[a]===nb[c])
    const full = !nb.includes('')
    pushState({ board:nb, turn:turn==='X'?'O':'X', winner: won?turn: full?'draw':null })
  }

  const reset = () => pushState({ board:Array(9).fill(''), turn:'X', winner:null })

  return (
    <div className={styles.game}>
      <div className={styles.playersRow}>
        <span className={`chip ${turn==='X'&&!winner?'active':''}`}>✕ {players[0]||'J1'}</span>
        <span className={styles.vs}>vs</span>
        <span className={`chip ${turn==='O'&&!winner?'active':''}`}>○ {players[1]||'J2'}</span>
      </div>
      <div className={styles.status}>
        {winner==='draw'?'🤝 Égalité !':winner?`🏆 ${winner} gagne !`:isMulti&&!myTurn?'⏳ Tour de l\'adversaire…':`Tour de ${turn==='X'?'✕':'○'}`}
      </div>
      <div className={styles.tttBoard}>
        {board.map((v,i)=>(
          <div key={i} className={`${styles.tttCell} ${v?'taken':''}`} onClick={()=>click(i)}>
            <span className={v==='X'?styles.tttX:styles.tttO}>{v==='X'?'✕':v==='O'?'○':''}</span>
          </div>
        ))}
      </div>
      {isMulti&&players.length<2&&<p style={{color:'var(--muted)',fontSize:'0.85rem',marginTop:'1rem'}}>En attente d&apos;un adversaire…</p>}
      <button className="reset-btn" onClick={reset}>Nouvelle partie</button>
    </div>
  )
}
