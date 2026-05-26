.page { min-height: 100vh; }

.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  background: var(--bg);
  z-index: 10;
}

.logo { font-size: 1.3rem; font-weight: 800; letter-spacing: -0.03em; color: var(--text); }
.logo span { color: var(--accent); }

.navRight { display: flex; align-items: center; gap: 12px; }

.pseudoBtn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--bg3);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 5px 14px 5px 5px;
  color: var(--muted);
  font-size: 0.85rem;
  transition: all 0.15s;
}
.pseudoBtn:hover { border-color: var(--accent); color: var(--text); }

.avatar {
  width: 28px; height: 28px;
  border-radius: 50%;
  background: var(--bg3);
  border: 1px solid var(--accent);
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700; color: var(--accent);
}

.lbBtn { font-size: 0.82rem !important; padding: 6px 14px !important; }

.hero {
  padding: 3.5rem 2rem 2rem;
  text-align: center;
}
.hero h1 {
  font-size: clamp(1.8rem, 5vw, 3rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.15;
  margin-bottom: 0.75rem;
}
.hero h1 em { font-style: normal; color: var(--accent); }
.hero p { color: var(--muted); font-size: 1rem; }

.joinBox {
  max-width: 440px;
  margin: 1.5rem auto 0;
  padding: 0 1rem;
}
.joinRow { display: flex; gap: 8px; }

.filters {
  display: flex;
  gap: 8px;
  justify-content: center;
  padding: 1.5rem 1rem 0;
}
.filterBtn {
  background: var(--bg3);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 6px 18px;
  font-size: 0.82rem;
  color: var(--muted);
  transition: all 0.15s;
}
.filterBtn:hover { color: var(--text); }
.filterActive { border-color: var(--accent) !important; color: #c0b8ff !important; }

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 12px;
  padding: 1.5rem 2rem 3rem;
  max-width: 1100px;
  margin: 0 auto;
}

.gameCard {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 1.25rem 1rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
  overflow: hidden;
}
.gameCard:hover {
  border-color: rgba(124,111,239,0.4);
  background: #1e1e38;
  transform: translateY(-2px);
}
.gameCard:active { transform: scale(0.98); }

.gameIcon { font-size: 2.4rem; display: block; margin-bottom: 0.5rem; }
.gameName { font-size: 0.9rem; font-weight: 600; color: var(--text); }
.gameDesc { font-size: 0.72rem; color: var(--muted); margin-top: 3px; }

.badge {
  position: absolute;
  top: 8px; right: 8px;
  background: #2d2a55;
  color: var(--accent);
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  padding: 2px 7px;
  border-radius: 20px;
}

/* MODAL */
.modalBg {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.75);
  z-index: 100;
  display: flex; align-items: center; justify-content: center;
  padding: 1rem;
}
.modal {
  background: #141420;
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 2rem;
  width: 100%; max-width: 400px;
}
.modal h2 { font-size: 1.2rem; font-weight: 700; margin-bottom: 0.4rem; }
.modal p { color: var(--muted); font-size: 0.85rem; margin-bottom: 1.25rem; }

.presets {
  display: flex; flex-wrap: wrap; gap: 7px;
  margin-bottom: 1rem;
}
.preset {
  background: var(--bg3);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 5px 12px;
  font-size: 0.8rem;
  color: var(--muted);
  transition: all 0.15s;
}
.preset:hover { border-color: var(--accent); color: var(--text); }

@media (max-width: 600px) {
  .nav { padding: 0.75rem 1rem; }
  .grid { padding: 1rem 1rem 2rem; }
  .lbBtn { display: none; }
}
