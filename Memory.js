import styles from './Games.module.css'
const SIZE = 15
const EMPTY = () => Array.from({length:SIZE},()=>Array(SIZE).fill(0))

function check5(board, r, c, t) {
  const dirs=[[0,1],[1,0],[1,1],[1,-1]]
  return dirs.some(([dr,dc])=>{
    let cnt=1
    for(const s of[1,-1]){let nr=r+dr*s,nc=c+dc*s;while(nr>=0&&nr<SIZE&&nc>=0&&nc<SIZE&&board[nr][nc]===t){cnt++;nr+=dr*s;nc+=dc*s}}
    return cnt>=5
  })
}

export default function Gomoku({ pseudo, players, state, pushState }) {
  const board = state.board || EMPTY()
  const turn = state.turn || 1
  const winner = state.winner || null
  const myIndex = players.indexOf(pseudo)
  const isMulti = players.length >= 2
  const myColor = myIndex===0?1:myIndex===1?2:null
  const myTurn = !isMulti||turn===myColor

  const place = (r,c) => {
    if(winner||board[r][c]||!myTurn) return
    const nb=board.map(row=>[...row]); nb[r][c]=turn
    const won=check5(nb,r,c,turn)
    pushState({board:nb,turn:turn===1?2:1,winner:won?turn:null})
  }
  const reset=()=>pushState({board:EMPTY(),turn:1,winner:null})

  return (
    <div className={styles.game}>
      <div className={styles.playersRow}>
        <span className={`chip ${turn===1&&!winner?'active':''}`}>⚫ {players[0]||'J1'}</span>
        <span className={styles.vs}>vs</span>
        <span className={`chip ${turn===2&&!winner?'active':''}`}>⚪ {players[1]||'J2'}</span>
      </div>
      <div className={styles.status}>
        {winner?`🏆 ${winner===1?'⚫':'⚪'} gagne ! (5 d'affilée)`:isMulti&&!myTurn?'⏳ Tour de l\'adversaire…':turn===1?'⚫ Tour des noirs':'⚪ Tour des blancs'}
      </div>
      <div className={styles.goBoard} style={{gridTemplateColumns:`repeat(${SIZE}, 28px)`,background:'#7a5e2e'}}>
        {board.map((row,r)=>row.map((v,c)=>(
          <div key={`${r}${c}`} className={styles.goCell} style={{width:28,height:28}} onClick={()=>place(r,c)}>
            {v!==0&&<div className={`${styles.goStone} ${v===1?styles.goBlack:styles.goWhite}`} style={{width:20,height:20}}/>}
          </div>
        )))}
      </div>
      {isMulti&&players.length<2&&<p style={{color:'var(--muted)',fontSize:'0.85rem',marginTop:'1rem'}}>En attente d&apos;un adversaire…</p>}
      <button className="reset-btn" onClick={reset}>Nouvelle partie</button>
    </div>
  )
}
