*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #0c0c14;
  --bg2: #13131f;
  --bg3: #1a1a2e;
  --border: #252540;
  --border2: #353560;
  --text: #f0f0f8;
  --muted: #888;
  --accent: #7c6fef;
  --accent2: #5a4fd4;
  --red: #e24b4a;
  --green: #1d9e75;
  --amber: #ef9f27;
  --radius: 12px;
  --radius-lg: 18px;
}

html, body { background: var(--bg); color: var(--text); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; min-height: 100vh; }

a { color: inherit; text-decoration: none; }

button { cursor: pointer; font-family: inherit; }

input, textarea { font-family: inherit; }

.btn {
  border: none;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 600;
  padding: 0.7rem 1.2rem;
  transition: all 0.15s;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.btn-primary { background: var(--accent); color: #fff; }
.btn-primary:hover { background: var(--accent2); }
.btn-ghost { background: var(--bg3); color: var(--muted); border: 1px solid var(--border); }
.btn-ghost:hover { color: var(--text); border-color: var(--border2); }
.btn-danger { background: var(--red); color: #fff; }

.input {
  background: var(--bg3);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 0.7rem 1rem;
  color: var(--text);
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.2s;
  width: 100%;
}
.input:focus { border-color: var(--accent); }
.input::placeholder { color: #555; }

.card {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
}

.chip {
  background: var(--bg3);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 4px 14px;
  font-size: 0.8rem;
  color: var(--muted);
}
.chip.active { border-color: var(--accent); color: #c0b8ff; }

.status-bar {
  font-size: 0.95rem;
  font-weight: 600;
  color: #c0b8ff;
  min-height: 28px;
  text-align: center;
  margin: 0.75rem 0;
}

.reset-btn {
  background: var(--bg3);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--muted);
  font-size: 0.82rem;
  padding: 6px 16px;
  margin-top: 0.75rem;
  transition: all 0.15s;
}
.reset-btn:hover { color: var(--text); border-color: var(--accent); }
