import React, { useState } from 'react'

const people = [['Ravi Shah', 2140, 640, 210], ['Meera Iyer', 2085, 590, 260], ['Kabir Khan', 1990, 700, 180], ['You', 1658, 520, 240], ['Neha Joshi', 1602, 410, 120], ['Arjun Mehta', 1544, 380, 150]]

export function Leaderboard() {
  const periods = { 'All time': 1, Monthly: 2, Weekly: 3 }
  const [p, setP] = useState('Weekly')
  const list = [...people].sort((a, b) => b[periods[p]] - a[periods[p]])
  return <main className="narrow">
    <h2>Leaderboard</h2>
    <div className="row">{Object.keys(periods).map(x => <button key={x} className={p === x ? 'on' : ''} onClick={() => setP(x)}>{x}</button>)}</div>
    <div className="grid three">{list.slice(0, 3).map((u, i) => <section className="podium" key={u[0]}><b className="big">{'#' + (i + 1)}</b><h3>{u[0]}</h3><p>{u[periods[p]]} points</p></section>)}</div>
    <table><thead><tr><th>Rank</th><th>Coder</th><th>Points</th></tr></thead>
      <tbody>{list.map((u, i) => <tr key={u[0]} className={u[0] === 'You' ? 'me' : ''}><td>{i + 1}</td><td>{u[0]}</td><td>{u[periods[p]]}</td></tr>)}</tbody></table>
  </main>
}

