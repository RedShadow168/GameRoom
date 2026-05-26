.page { min-height: 100vh; }

.nav {
  display: flex; align-items: center; gap: 12px;
  padding: 0.75rem 1.5rem;
  border-bottom: 1px solid var(--border);
  position: sticky; top: 0; background: var(--bg); z-index: 10;
}
.backBtn {
  background: var(--bg3); border: 1px solid var(--border);
  border-radius: 8px; color: var(--muted); font-size: 0.82rem; padding: 6px 12px;
}
.backBtn:hover { color: var(--text); }
.title { font-size: 1rem; font-weight: 700; }

.content { max-width: 700px; margin: 0 auto; padding: 2rem 1rem; }

.filters {
  display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 2rem;
}
.filterBtn {
  background: var(--bg3); border: 1px solid var(--border);
  border-radius: 20px; padding: 5px 14px; font-size: 0.8rem; color: var(--muted);
  transition: all 0.15s;
}
.filterBtn:hover { color: var(--text); }
.active { border-color: var(--accent) !important; color: #c0b8ff !important; }

.empty { text-align: center; padding: 3rem 0; color: var(--text); }

.table { display: flex; flex-direction: column; gap: 8px; }

.row {
  display: flex; align-items: center; gap: 12px;
  background: var(--bg2); border: 1px solid var(--border);
  border-radius: 12px; padding: 0.85rem 1rem;
  transition: border-color 0.15s;
}
.row:hover { border-color: var(--border2); }
.top { border-color: rgba(124,111,239,0.3); }

.rank { font-size: 1.1rem; min-width: 32px; text-align: center; }
.playerInfo { flex: 1; min-width: 0; }
.playerName { font-weight: 600; font-size: 0.95rem; display: block; }
.gameName { font-size: 0.75rem; color: var(--muted); }
.score { font-size: 1.1rem; font-weight: 700; color: var(--accent); min-width: 60px; text-align: right; }
.date { font-size: 0.72rem; color: var(--muted); min-width: 70px; text-align: right; }
