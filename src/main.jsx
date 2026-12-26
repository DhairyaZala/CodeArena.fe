import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Problems } from './pages.jsx'
import { Interview } from './more.jsx'
import { Dashboard } from './dashboard.jsx'
import { Solve } from './solve.jsx'
import { Leaderboard } from './extra.jsx'
import { Landing, SignIn } from './landing.jsx'
import { Palette } from './palette.jsx'
import { Icon } from './icons.jsx'
import './styles.css'

const links = [['problems', 'Problems'], ['solve', 'Daily challenge'], ['interview', 'Mock interview'], ['dashboard', 'Dashboard'], ['leaderboard', 'Leaderboard']]
const pages = { problems: Problems, solve: Solve, interview: Interview, dashboard: Dashboard, leaderboard: Leaderboard }
const load = key => { try { return localStorage.getItem(key) } catch { return null } }
const save = (key, v) => { try { v ? localStorage.setItem(key, v) : localStorage.removeItem(key) } catch {} }

function App() {
  const read = () => location.hash.slice(1)
  const [page, setPage] = useState(read), [open, setOpen] = useState(false), [user, setUser] = useState(() => load('user'))
  const [theme, setTheme] = useState(() => load('theme') || 'dark')
  useEffect(() => { document.documentElement.dataset.theme = theme; save('theme', theme) }, [theme])
  useEffect(() => {
    const on = () => { setPage(read()); setOpen(false); scrollTo(0, 0) }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  const signIn = name => { save('user', name); setUser(name); location.hash = name ? 'dashboard' : '' }
  const Page = pages[page], app = Boolean(Page)
  return <>
    <nav className={app ? 'side' : ''}>
      <a className="logo" href="#" aria-label="CodeArena home"><svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l10 6v10l-10 6-10-6V7z" style={{ fill: 'var(--teal)' }} /><path d="M9.5 8.5L6 12l3.5 3.5M14.5 8.5L18 12l-3.5 3.5" style={{ stroke: 'var(--on)' }} strokeWidth="2" fill="none" /></svg>CodeArena</a>
      <Palette items={links} />
      <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <div className={open ? 'links open' : 'links'}>
        {links.map(([to, label]) => <a key={to} href={'#' + to} title={label} aria-label={label} className={page === to ? 'on' : ''}>{app ? <Icon d={to} /> : label}</a>)}
        <button className="end" title="Switch theme" aria-label="Switch theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}><Icon d={theme === 'dark' ? 'sun' : 'moon'} /></button>
        {user ? <button title={'Sign out ' + user} aria-label="Sign out" onClick={() => signIn(null)}><Icon d="out" /></button>
          : <a className={app ? '' : 'btn green'} href="#signin" aria-label="Sign in">{app ? <Icon d="user" /> : 'Sign in'}</a>}
      </div>
    </nav>
    <div className={app ? 'app' : ''}>{page === 'signin' ? <SignIn onSignIn={signIn} /> : Page ? <Page /> : <Landing />}</div>
    {!app && <footer><b>CodeArena</b><span>{links.map(([to, label]) => <a key={to} href={'#' + to}>{label}</a>)}</span><small>© 2026 CodeArena</small></footer>}
  </>
}
createRoot(document.getElementById('root')).render(<App />)
