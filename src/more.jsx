import React, { useEffect, useState } from 'react'
import { companies } from './pages.jsx'

const styles = [['Strict', 'No hand-holding', 'Pushes back on weak answers.'], ['Standard', 'Real interview feel', 'Balanced guidance.'], ['Coaching', 'Learn as you go', 'Offers hints and explains mistakes.']]
const levels = [['Easy', 15], ['Medium', 30], ['Hard', 45]]

export function Interview() {
  const [style, setStyle] = useState('Standard'), [co, setCo] = useState(''), [q, setQ] = useState('')
  const [n, setN] = useState([0, 2, 1])
  const change = (i, d) => setN(n.map((v, j) => j === i ? Math.max(0, Math.min(3, v + d)) : v))
  const total = n.reduce((s, v, i) => s + v * levels[i][1], 0)
  return <main className="narrow">
    <h2>Coding mock interview</h2><p>Practise under real conditions with an AI interviewer.</p>
    <h3>1. Choose an interviewer style</h3>
    <div className="grid three">{styles.map(([name, a, b]) => <button key={name} className={style === name ? 'card on' : 'card'} onClick={() => setStyle(name)}><b>{name}</b><span>{a}</span><small>{b}</small></button>)}</div>
    <h3>2. Choose problems</h3>
    <div className="split">
      <section><h3>Filter by company</h3><input placeholder="Search companies" value={q} onChange={e => setQ(e.target.value)} />
        <div className="grid three">{companies.filter(c => c.toLowerCase().includes(q.toLowerCase())).map(c => <button key={c} className={co === c ? 'on' : ''} onClick={() => setCo(co === c ? '' : c)}>{c}</button>)}</div></section>
      <section><p>{style} mode</p>
        {levels.map(([name, m], i) => <div key={name} className={'level ' + name}><span><b>{name}</b><br /><small>{m} min per problem</small></span>
          <span><button aria-label={'Fewer ' + name} onClick={() => change(i, -1)}>−</button> {n[i]} <button aria-label={'More ' + name} onClick={() => change(i, 1)}>+</button></span></div>)}
        <p>Estimated duration: <b>{total} min</b></p>
        <a className="btn green" href="#solve">Start interview</a></section>
    </div>
  </main>
}

