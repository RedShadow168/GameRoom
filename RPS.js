.game {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  max-width: 600px;
}

.playersRow { display: flex; align-items: center; gap: 10px; margin-bottom: 0.25rem; }
.vs { font-size: 0.75rem; color: var(--muted); }
.status { font-size: 0.95rem; font-weight: 600; color: #c0b8ff; min-height: 26px; text-align: center; }

/* CHESS */
.chessBoard {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  width: min(480px, 92vw);
  height: min(480px, 92vw);
  border: 2px solid var(--border2);
  border-radius: 4px;
  overflow: hidden;
  user-select: none;
}
.chessCell {
  display: flex; align-items: center; justify-content: center;
  font-size: clamp(1.2rem, 4.5vw, 1.9rem);
  cursor: pointer;
  position: relative;
  transition: opacity 0.1s;
}
.chessCell:hover { opacity: 0.85; }
.light { background: #d9d0e8; }
.dark  { background: #5c4e8a; }
.selCell { background: #f0c040 !important; }
.possCell { background: rgba(79,195,106,0.35) !important; }
.dot {
  position: absolute;
  width: 28%; height: 28%;
  border-radius: 50%;
  background: rgba(30,180,60,0.65);
  pointer-events: none;
}

/* C4 */
.c4Board {
  display: inline-grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 5px;
  background: var(--bg3);
  border: 1px solid var(--border);
  padding: 10px;
  border-radius: 16px;
}
.c4Col { display: grid; gap: 5px; cursor: pointer; }
.c4Col:hover .c4Cell:first-child { border-color: var(--accent); }
.c4Cell {
  width: clamp(30px, 8vw, 46px);
  height: clamp(30px, 8vw, 46px);
  border-radius: 50%;
  background: #0a0a14;
  border: 1px solid var(--border);
  transition: background 0.1s;
}
.c4Red    { background: #e24b4a !important; border-color: #a32d2d !important; }
.c4Yellow { background: #ef9f27 !important; border-color: #ba7517 !important; }

/* TTT */
.tttBoard { display: grid; grid-template-columns: repeat(3,1fr); gap: 8px; width: min(300px, 85vw); }
.tttCell {
  aspect-ratio: 1;
  background: var(--bg3); border: 1px solid var(--border); border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
  font-size: 2.5rem; cursor: pointer; transition: background 0.15s; user-select: none;
}
.tttCell:hover:not(.taken) { background: #1e1e38; }
.tttX { color: var(--accent); }
.tttO { color: var(--amber); }

/* GO */
.goBoard {
  display: inline-grid;
  border: 2px solid var(--border);
  border-radius: 4px;
  background: #7a5e2e;
  padding: 8px;
}
.goRow { display: flex; }
.goCell {
  width: 30px; height: 30px;
  position: relative; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
}
.goCell::before {
  content: ''; position: absolute;
  top: 50%; left: 0; right: 0; height: 1px;
  background: #5a4420; transform: translateY(-50%);
}
.goCell::after {
  content: ''; position: absolute;
  left: 50%; top: 0; bottom: 0; width: 1px;
  background: #5a4420; transform: translateX(-50%);
}
.goStone {
  width: 24px; height: 24px; border-radius: 50%; z-index: 2; position: relative;
}
.goBlack { background: #111; box-shadow: inset -2px -2px 4px rgba(255,255,255,0.15); }
.goWhite { background: #eee; border: 1px solid #aaa; box-shadow: inset -2px -2px 4px rgba(0,0,0,0.2); }

/* CHECKERS */
.checkersBoard {
  display: grid; grid-template-columns: repeat(8,1fr);
  width: min(400px, 90vw); height: min(400px, 90vw);
  border: 2px solid var(--border2); border-radius: 4px; overflow: hidden;
}
.checkersLight { background: #e8dfc0; }
.checkersDark  { background: #6b4c2a; cursor: pointer; }
.checkersDark:hover { opacity: 0.85; }
.checkersPiece {
  width: 72%; height: 72%; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.1rem;
}
.checkersRed  { background: #e24b4a; border: 2px solid #a32d2d; }
.checkersBlue { background: #378add; border: 2px solid #185fa5; }
.checkersKing::after { content: '♛'; font-size: 0.7rem; color: gold; position: absolute; }
.checkersSel { background: #f0c040 !important; }

/* BATTLESHIP */
.battleGrid {
  display: inline-grid; gap: 3px;
  background: var(--bg3); border: 1px solid var(--border);
  padding: 8px; border-radius: 12px;
}
.battleCell {
  width: clamp(26px, 6vw, 38px);
  height: clamp(26px, 6vw, 38px);
  background: #0a1525; border: 1px solid #1a3050;
  border-radius: 4px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.85rem; transition: background 0.1s;
}
.battleCell:hover:not(.hit):not(.miss) { background: #152035; }
.battleHit  { background: #5a1010 !important; border-color: var(--red) !important; }
.battleMiss { background: #1a1a2e !important; }
.battleShip { background: #1a3050 !important; }

/* RPS */
.rpsChoices { display: flex; gap: 14px; margin: 1rem 0; }
.rpsBtn {
  font-size: 2.4rem; background: var(--bg3);
  border: 2px solid var(--border); border-radius: 16px; padding: 1rem 1.3rem;
  transition: all 0.15s;
}
.rpsBtn:hover { border-color: var(--accent); transform: scale(1.07); }
.rpsVs { font-size: 2rem; margin: 0.5rem 0; min-height: 50px; text-align: center; }
.rpsResult { font-size: 1.1rem; font-weight: 700; min-height: 30px; text-align: center; }
.rpsScore { font-size: 0.82rem; color: var(--muted); text-align: center; margin-bottom: 0.5rem; }

/* HANGMAN */
.hangFig { font-size: 5rem; text-align: center; min-height: 90px; }
.hangWord { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; margin: 1rem 0; }
.hangSlot {
  width: 30px; text-align: center; font-size: 1.3rem; font-weight: 700;
  border-bottom: 2px solid var(--accent); padding-bottom: 3px;
}
.hangKb { display: flex; flex-wrap: wrap; gap: 5px; justify-content: center; max-width: 340px; }
.hangKey {
  background: var(--bg3); border: 1px solid var(--border); border-radius: 7px;
  color: var(--text); font-size: 0.82rem; padding: 5px 9px; min-width: 32px; transition: all 0.15s;
}
.hangKey:hover:not(:disabled) { border-color: var(--accent); }
.hangKey:disabled { opacity: 0.3; cursor: not-allowed; }

/* QUIZ */
.quizQ { font-size: 1.1rem; font-weight: 600; max-width: 480px; text-align: center; line-height: 1.5; margin-bottom: 1.25rem; }
.quizOpts { display: flex; flex-direction: column; gap: 9px; width: 100%; max-width: 420px; }
.quizOpt {
  background: var(--bg3); border: 1px solid var(--border);
  border-radius: 12px; padding: 0.8rem 1.1rem; cursor: pointer;
  font-size: 0.9rem; text-align: left; transition: all 0.15s;
}
.quizOpt:hover:not(:disabled) { border-color: var(--accent); }
.quizCorrect { border-color: var(--green) !important; background: rgba(4,52,44,0.4) !important; color: #5dcaa5 !important; }
.quizWrong   { border-color: var(--red)   !important; background: rgba(80,19,19,0.4) !important; color: #f09595 !important; }
.quizScore { font-size: 0.82rem; color: var(--muted); margin-bottom: 0.5rem; }

/* MEMORY */
.memGrid { display: grid; gap: 8px; }
.memCard {
  aspect-ratio: 1;
  background: var(--bg3); border: 1px solid var(--border); border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.6rem; cursor: pointer; transition: all 0.2s;
  user-select: none;
}
.memCard:hover:not(.memFlipped):not(.memMatched) { border-color: var(--accent); }
.memFlipped, .memMatched { background: #1e1e38 !important; border-color: var(--border2) !important; }
.memMatched { opacity: 0.6; }

/* SNAKE */
.snakeWrap { position: relative; }
.snakeCanvas { display: block; border: 1px solid var(--border); border-radius: 8px; }
.snakeOverlay {
  position: absolute; inset: 0; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 12px;
  background: rgba(0,0,0,0.7); border-radius: 8px;
}

/* MINESWEEPER */
.mineGrid { display: inline-grid; gap: 2px; }
.mineCell {
  width: clamp(24px, 5.5vw, 34px); height: clamp(24px, 5.5vw, 34px);
  background: var(--bg3); border: 1px solid var(--border); border-radius: 4px;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.75rem; font-weight: 700; cursor: pointer; transition: background 0.1s;
}
.mineCell:hover:not(.revealed) { background: var(--bg); border-color: var(--accent); }
.mineRevealed { background: #0a0a14 !important; cursor: default; border-color: #111 !important; }
.mineFlagged { background: #2a1020 !important; border-color: #8b2252 !important; }
.mineBomb { background: #5a1010 !important; border-color: var(--red) !important; }

/* WORDLE */
.wordleGrid { display: flex; flex-direction: column; gap: 6px; }
.wordleRow { display: flex; gap: 6px; }
.wordleTile {
  width: 52px; height: 52px; border: 2px solid var(--border);
  border-radius: 6px; display: flex; align-items: center; justify-content: center;
  font-size: 1.4rem; font-weight: 800; text-transform: uppercase; transition: background 0.3s;
}
.wordleCorrect { background: #1d9e75 !important; border-color: #1d9e75 !important; color: #fff !important; }
.wordlePresent { background: #ef9f27 !important; border-color: #ef9f27 !important; color: #fff !important; }
.wordleAbsent  { background: #2a2a3e !important; border-color: #2a2a3e !important; color: #aaa !important; }
.wordleKb { display: flex; flex-direction: column; gap: 5px; margin-top: 0.75rem; align-items: center; }
.wordleKbRow { display: flex; gap: 4px; }
.wordleKey {
  background: var(--bg3); border: 1px solid var(--border); border-radius: 6px;
  color: var(--text); font-size: 0.8rem; font-weight: 600; padding: 6px; min-width: 30px;
  text-align: center; text-transform: uppercase;
}
.wordleKey:hover { border-color: var(--accent); }
.wordleKeyCorrect { background: #1d9e75 !important; border-color: #1d9e75 !important; }
.wordleKeyPresent { background: #ef9f27 !important; border-color: #ef9f27 !important; }
.wordleKeyAbsent  { background: #2a2a3e !important; border-color: #2a2a3e !important; color: #666 !important; }

/* 2048 */
.g2048Board { display: grid; grid-template-columns: repeat(4,1fr); gap: 8px; background: #1a1a2e; padding: 10px; border-radius: 12px; }
.g2048Cell {
  width: clamp(60px, 14vw, 80px); height: clamp(60px, 14vw, 80px);
  border-radius: 8px; display: flex; align-items: center; justify-content: center;
  font-size: clamp(1rem, 3vw, 1.4rem); font-weight: 800; transition: background 0.1s;
}

/* BREAKOUT */
.breakoutCanvas { display: block; border: 1px solid var(--border); border-radius: 8px; }

/* GOMOKU */
.gomokuBoard { display: inline-grid; border: 2px solid var(--border); background: #7a5e2e; padding: 6px; border-radius: 4px; }

/* MATHRACE */
.mathQ { font-size: 2rem; font-weight: 800; margin: 1rem 0; text-align: center; }
.mathOpts { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 100%; max-width: 320px; }
.mathOpt {
  background: var(--bg3); border: 1px solid var(--border); border-radius: 12px;
  padding: 1rem; font-size: 1.2rem; font-weight: 700; cursor: pointer; text-align: center;
  transition: all 0.15s;
}
.mathOpt:hover { border-color: var(--accent); }
.mathTimer { font-size: 0.82rem; color: var(--muted); }
.mathScoreVal { font-size: 1.5rem; font-weight: 800; color: var(--accent); }

/* TYPERACE */
.typeText {
  font-size: 1.1rem; line-height: 1.8; max-width: 480px; text-align: left;
  background: var(--bg3); border: 1px solid var(--border); border-radius: 12px;
  padding: 1rem 1.25rem; margin-bottom: 0.75rem; letter-spacing: 0.02em;
}
.typeCorrect { color: var(--green); }
.typeWrong   { color: var(--red); background: rgba(226,75,74,0.15); border-radius: 2px; }
.typePending { color: var(--muted); }
.typeInput { width: 100%; max-width: 480px; }
.typeStats { display: flex; gap: 20px; font-size: 0.82rem; color: var(--muted); }
.typeStatVal { font-weight: 700; color: var(--text); }
