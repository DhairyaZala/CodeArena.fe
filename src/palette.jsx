import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Icon } from './icons.jsx'

export function Palette({ items }) {
  const [open, setOpen] = useState(false), [q, setQ] = useState(''), [at, setAt] = useState(0)
  const show = () => { setQ(''); setAt(0); setOpen(true) }
  useEffect(() => {
    const key = e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); show() }
      if (e.key === 'Escape') setOpen(false)
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [])
  const list = items.filter(([, label]) => label.toLowerCase().includes(q.toLowerCase()))
  const go = to => { location.hash = to; setOpen(false) }
  const keys = e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setAt(a => Math.max(0, Math.min(list.length - 1, a + (e.key === 'ArrowDown' ? 1 : -1)))) }
    if (e.key === 'Enter' && list[at]) go(list[at][0])
  }
  return <>
    <button onClick={show} aria-label="Search"><Icon d="search" /><span> Search</span> <kbd>Ctrl K</kbd></button>
    {open && createPortal(<div className="overlay" onClick={() => setOpen(false)}>
      <div className="palette" role="dialog" aria-label="Go to page" onClick={e => e.stopPropagation()}>
        <input autoFocus placeholder="Where to?" value={q} onChange={e => { setQ(e.target.value); setAt(0) }} onKeyDown={keys} />
        {list.map(([to, label], i) => <button key={to} className={i === at ? 'on' : ''} onClick={() => go(to)}>{label}</button>)}
      </div>
    </div>, document.body)}
  </>
}
