.wrap { position: relative; }

.trigger {
  display: flex; align-items: center; gap: 6px;
  background: var(--bg3); border: 1px solid var(--border);
  border-radius: 20px; padding: 5px 12px;
  color: var(--muted); font-size: 0.82rem;
  transition: all 0.15s; white-space: nowrap;
}
.trigger:hover { border-color: var(--accent); color: var(--text); }
.langName { max-width: 80px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.caret { font-size: 0.6rem; }

.dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 240px;
  background: #141420;
  border: 1px solid var(--border);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0,0,0,0.5);
  z-index: 200;
}

.searchWrap { padding: 10px 10px 6px; border-bottom: 1px solid var(--border); }
.searchInput {
  width: 100%; background: var(--bg3); border: 1px solid var(--border);
  border-radius: 8px; padding: 6px 10px; color: var(--text); font-size: 0.82rem; outline: none;
}
.searchInput:focus { border-color: var(--accent); }
.searchInput::placeholder { color: #555; }

.list { max-height: 320px; overflow-y: auto; padding: 4px 0; }
.list::-webkit-scrollbar { width: 4px; }
.list::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 4px; }

.regionLabel {
  padding: 8px 12px 4px;
  font-size: 0.68rem; font-weight: 700;
  color: #555; text-transform: uppercase; letter-spacing: 0.06em;
}

.item {
  display: flex; align-items: center; gap: 8px;
  width: 100%; padding: 7px 12px;
  background: none; border: none;
  color: var(--muted); font-size: 0.84rem;
  text-align: left; transition: background 0.1s;
}
.item:hover { background: var(--bg3); color: var(--text); }
.active { color: #c0b8ff !important; }
.check { margin-left: auto; color: var(--accent); font-size: 0.8rem; }

.footer {
  padding: 6px 12px;
  font-size: 0.72rem; color: #444;
  border-top: 1px solid var(--border);
  text-align: center;
}
