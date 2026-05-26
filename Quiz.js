import { useState, useEffect, useRef } from 'react'
import { LANGUAGES, getT } from '../lib/i18n'
import styles from './LangSelector.module.css'

export default function LangSelector({ lang, setLang }) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const ref = useRef(null)
  const t = getT(lang)

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const filtered = LANGUAGES.filter(l =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.code.toLowerCase().includes(search.toLowerCase())
  )

  const current = LANGUAGES.find(l => l.code === lang) || LANGUAGES[0]

  // Group by region
  const regions = [
    { label: '🌍 Europe', codes: ['fr','en','de','it','es','pt','nl','sv','no','da','fi','pl','cs','sk','hu','ro','bg','hr','sr','uk','ru','el','lt','lv','et','ca','eu','cy','is'] },
    { label: '🌏 Asie', codes: ['ja','zh','zh-TW','ko','hi','bn','ur','ta','te','id','ms','th','vi','tl'] },
    { label: '🌎 Amériques', codes: ['pt-BR','es-MX','es-AR','ht','qu','gn'] },
    { label: '🌍 Moyen-Orient & Afrique', codes: ['ar','he','fa','tr','sw','af'] },
  ]

  return (
    <div className={styles.wrap} ref={ref}>
      <button className={styles.trigger} onClick={() => setOpen(o => !o)}>
        <span>{current.flag}</span>
        <span className={styles.langName}>{current.name}</span>
        <span className={styles.caret}>{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className={styles.dropdown}>
          <div className={styles.searchWrap}>
            <input
              className={styles.searchInput}
              placeholder="Rechercher une langue…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              autoFocus
            />
          </div>
          <div className={styles.list}>
            {search ? (
              filtered.map(l => (
                <button key={l.code} className={`${styles.item} ${l.code === lang ? styles.active : ''}`}
                  onClick={() => { setLang(l.code); setOpen(false); setSearch('') }}>
                  <span>{l.flag}</span> <span>{l.name}</span>
                  {l.code === lang && <span className={styles.check}>✓</span>}
                </button>
              ))
            ) : (
              regions.map(region => {
                const langs = LANGUAGES.filter(l => region.codes.includes(l.code))
                if (!langs.length) return null
                return (
                  <div key={region.label}>
                    <div className={styles.regionLabel}>{region.label}</div>
                    {langs.map(l => (
                      <button key={l.code} className={`${styles.item} ${l.code === lang ? styles.active : ''}`}
                        onClick={() => { setLang(l.code); setOpen(false); setSearch('') }}>
                        <span>{l.flag}</span> <span>{l.name}</span>
                        {l.code === lang && <span className={styles.check}>✓</span>}
                      </button>
                    ))}
                  </div>
                )
              })
            )}
          </div>
          <div className={styles.footer}>{LANGUAGES.length} langues disponibles</div>
        </div>
      )}
    </div>
  )
}
