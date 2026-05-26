import { useState, useEffect } from 'react'
import styles from './Games.module.css'

const INIT_BOARD = [
  ['♜','♞','♝','♛','♚','♝','♞','♜'],
  ['♟','♟','♟','♟','♟','♟','♟','♟'],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['♙','♙','♙','♙','♙','♙','♙','♙'],
  ['♖','♘','♗','♕','♔','♗','♘','♖'],
]

const WHITE = '♔♕♖♗♘♙'
const BLACK = '♚♛♜♝♞♟'
const isW = p => WHITE.includes(p)
const isB = p => BLACK.includes(p)

function getMoves(board, r, c) {
  const p = board[r][c]; if (!p) return []
  const moves = []
  const add = (nr, nc) => {
    if (nr<0||nr>7||nc<0||nc>7) return
    const t = board[nr][nc]
    if (!t || (isW(p)&&isB(t)) || (isB(p)&&isW(t))) moves.push([nr,nc])
  }
  const slide = (dr, dc) => {
    let nr=r+dr, nc=c+dc
    while(nr>=0&&nr<=7&&nc>=0&&nc<=7) {
      const t=board[nr][nc]
      if(t) { if((isW(p)&&isB(t))||(isB(p)&&isW(t))) moves.push([nr,nc]); break }
      moves.push([nr,nc]); nr+=dr; nc+=dc
    }
  }
  if (p==='♙') {
    if (r>0&&!board[r-1][c]) moves.push([r-1,c])
    if (r===6&&!board[r-1][c]&&!board[r-2][c]) moves.push([r-2,c])
    if (r>0&&c>0&&isB(board[r-1][c-1])) moves.push([r-1,c-1])
    if (r>0&&c<7&&isB(board[r-1][c+1])) moves.push([r-1,c+1])
  } else if (p==='♟') {
    if (r<7&&!board[r+1][c]) moves.push([r+1,c])
    if (r===1&&!board[r+1][c]&&!board[r+2][c]) moves.push([r+2,c])
    if (r<7&&c>0&&isW(board[r+1][c-1])) moves.push([r+1,c-1])
    if (r<7&&c<7&&isW(board[r+1][c+1])) moves.push([r+1,c+1])
  } else if (p==='♘'||p==='♞') {
    [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].forEach(([dr,dc])=>add(r+dr,c+dc))
  } else if (p==='♖'||p==='♜') { [[1,0],[-1,0],[0,1],[0,-1]].forEach(d=>slide(...d)) }
  else if (p==='♗'||p==='♝') { [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(d=>slide(...d)) }
  else if (p==='♕'||p==='♛') { [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]].forEach(d=>slide(...d)) }
  else if (p==='♔'||p==='♚') { [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]].forEach(d=>add(r+d[0],c+d[1])) }
  return moves
}

export default function Chess({ pseudo, players, state, pushState }) {
  const myIndex = players.indexOf(pseudo) // 0=white 1=black
  const isMulti = players.length >= 2

  const board = state.board || INIT_BOARD.map(r=>[...r])
  const turn = state.turn || 'white'
  const winner = state.winner || null
  const [selected, setSelected] = useState(null)
  const [possibles, setPossibles] = useState([])

  const myColor = myIndex === 0 ? 'white' : myIndex === 1 ? 'black' : null
  const myTurn = !isMulti || (turn === 'white' && myColor === 'white') || (turn === 'black' && myColor === 'black')

  const click = (r, c) => {
    if (winner || !myTurn) return
    const p = board[r][c]
    if (selected) {
      const mv = possibles.find(([pr,pc])=>pr===r&&pc===c)
      if (mv) {
        const nb = board.map(row=>[...row])
        nb[r][c] = nb[selected[0]][selected[1]]
        nb[selected[0]][selected[1]] = ''
        if (nb[r][c]==='♙'&&r===0) nb[r][c]='♕'
        if (nb[r][c]==='♟'&&r===7) nb[r][c]='♛'
        const whiteKing = nb.flat().includes('♔')
        const blackKing = nb.flat().includes('♚')
        const newWinner = !whiteKing ? 'black' : !blackKing ? 'white' : null
        pushState({ board: nb, turn: turn==='white'?'black':'white', winner: newWinner })
        setSelected(null); setPossibles([])
      } else if (p && ((turn==='white'&&isW(p))||(turn==='black'&&isB(p)))) {
        setSelected([r,c]); setPossibles(getMoves(board,r,c))
      } else { setSelected(null); setPossibles([]) }
    } else if (p && ((turn==='white'&&isW(p))||(turn==='black'&&isB(p)))) {
      setSelected([r,c]); setPossibles(getMoves(board,r,c))
    }
  }

  const reset = () => { setSelected(null); setPossibles([]); pushState({ board: INIT_BOARD.map(r=>[...r]), turn:'white', winner:null }) }

  const poss = possibles.map(([r,c])=>`${r},${c}`)

  return (
    <div className={styles.game}>
      <div className={styles.playersRow}>
        <span className={`chip ${turn==='white'&&!winner?'active':''}`}>⬜ {players[0]||'J1'}</span>
        <span className={styles.vs}>vs</span>
        <span className={`chip ${turn==='black'&&!winner?'active':''}`}>⬛ {players[1]||'J2'}</span>
      </div>
      <div className={styles.status}>
        {winner ? `🏆 ${winner==='white'?'⬜':'⬛'} gagne !` : isMulti && !myTurn ? '⏳ Tour de l\'adversaire…' : turn==='white'?'⬜ Tour des blancs':'⬛ Tour des noirs'}
      </div>
      <div className={styles.chessBoard}>
        {board.map((row,r)=>row.map((p,c)=>{
          const isSel = selected&&selected[0]===r&&selected[1]===c
          const isPoss = poss.includes(`${r},${c}`)
          return (
            <div key={`${r}${c}`}
              className={`${styles.chessCell} ${(r+c)%2===0?styles.light:styles.dark} ${isSel?styles.selCell:''} ${isPoss?styles.possCell:''}`}
              onClick={()=>click(r,c)}>
              {p}
              {isPoss && <span className={styles.dot}/>}
            </div>
          )
        }))}
      </div>
      {isMulti && players.length < 2 && (
        <p style={{color:'var(--muted)',fontSize:'0.85rem',marginTop:'1rem'}}>En attente d&apos;un adversaire… Partage le lien !</p>
      )}
      <button className="reset-btn" onClick={reset}>Nouvelle partie</button>
    </div>
  )
}
