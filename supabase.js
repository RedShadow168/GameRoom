.page { display: flex; flex-direction: column; min-height: 100vh; }

.nav {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0.75rem 1.5rem;
  border-bottom: 1px solid var(--border);
  background: var(--bg);
  position: sticky; top: 0; z-index: 10;
  flex-wrap: wrap;
}

.backBtn {
  background: var(--bg3);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--muted);
  font-size: 0.82rem;
  padding: 6px 12px;
  transition: all 0.15s;
  white-space: nowrap;
}
.backBtn:hover { color: var(--text); }

.title { font-size: 1rem; font-weight: 700; flex: 1; }

.navRight { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }

.playersList { display: flex; gap: 6px; flex-wrap: wrap; }

.shareBtn { font-size: 0.82rem !important; padding: 6px 12px !important; white-space: nowrap; }

.gameArea {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.5rem 1rem 2rem;
  overflow-y: auto;
}
