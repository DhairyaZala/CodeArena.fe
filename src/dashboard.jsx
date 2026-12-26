import React from 'react'
import { Heatmap } from './pages.jsx'

const get = key => { try { return localStorage.getItem(key) } catch { return null } }
const Line = ({ pts }) => <svg viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><polyline points={pts.map((v, i) => `${i * 100 / (pts.length - 1)},${30 - v}`).join(' ')} fill="none" style={{ stroke: 'var(--ok)' }} strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg>
const stats = [['Problems solved', '371', '+12 this week', [4, 8, 7, 13, 11, 18, 24]], ['Submissions', '1,284', '+124 this week', [6, 5, 12, 10, 16, 14, 22]],
  ['Acceptance rate', '68%', '+3% this month', [10, 12, 9, 15, 16, 19, 21]], ['Day streak', '12', 'Best: 31', [2, 5, 8, 11, 14, 18, 22]]]
const sample = [['Two Sum', 'Accepted', '24 Dec'], ['Coin Change', 'Wrong answer', '23 Dec'], ['Number of Islands', 'Accepted', '22 Dec'], ['N-Queens', 'Time limit exceeded', '20 Dec']]
const topics = [['Arrays', 90], ['Greedy', 80], ['Strings', 70], ['Trees', 60], ['Graphs', 50], ['Dynamic programming', 40]]

export function Dashboard() {
  let mine = []
  try { mine = JSON.parse(get('subs')) || [] } catch {}
  const rows = [...mine.map(([v, d]) => ['Count Subarrays With Sum K', v, d]), ...sample].slice(0, 6)
  const hour = new Date().getHours()
  return <main>
    <div className="row spread"><div><h2>Good {hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening'}, {get('user') || 'coder'}</h2><p>Here is how your practice is going.</p></div><a className="btn green" href="#solve">Solve today’s challenge</a></div>
    <div className="stats">{stats.map(([label, value, note, pts]) => <section className="stat" key={label}><p>{label}</p><b className="big">{value}</b><small className="tag Easy">{note}</small><Line pts={pts} /></section>)}</div>
    <div className="split">
      <section><h3>Recent submissions</h3><div className="scroll"><table><thead><tr><th>Problem</th><th>Date</th><th>Status</th></tr></thead>
        <tbody>{rows.map(([name, v, date], i) => <tr key={i}><td>{name}</td><td>{date}</td><td><span className={'tag ' + (v.includes('Accepted') ? 'Easy' : v.includes('Wrong') ? 'Hard' : 'Medium')}>{v}</span></td></tr>)}</tbody></table></div></section>
      <section><h3>Topic mastery</h3>{topics.map(([t, v]) => <div key={t}><div className="row spread"><span>{t}</span><small>{v}%</small></div><div className="segments" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i} className={i < v / 10 ? 'on' : ''} />)}</div></div>)}</section>
      <section><h3>Activity</h3><Heatmap /></section>
      <section><h3>Contest rating</h3><b className="big">1658</b><Line pts={[3, 8, 9, 14, 16, 21, 27]} /></section>
      <section><h3>Recent contests</h3>{[['Weekly Contest 12', '+63'], ['Weekly Contest 11', '+12'], ['Weekly Contest 10', '−47']].map(([n, c]) => <div className="case spread" key={n}>{n}<b className={c[0] === '+' ? 'up' : 'down'}>{c}</b></div>)}</section>
      <section><h3>Achievements</h3>{['First solve', '10-day streak', '100 solved', 'Contest top 300'].map(a => <span className="tag badge" key={a}>{a}</span>)}</section>
    </div>
  </main>
}
