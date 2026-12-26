import React, { useEffect, useState } from 'react'

const load = key => { try { return JSON.parse(localStorage.getItem(key)) } catch { return null } }

export const Heatmap = () => <div className="heat">
  {Array.from({ length: 364 }, (_, i) => <i key={i} className={'h' + ((i * 7 + (i >> 3) * 5) % 11) % 5} />)}
</div>

export const Ring = ({ parts, label, sub }) => {
  let at = 0
  const stops = parts.map(([v, c]) => `${c} ${at}% ${(at += v)}%`).join(',')
  return <div className="ring" style={{ background: `conic-gradient(${stops},var(--line) ${at}% 100%)` }}>
    <div><b>{label}</b><small>{sub}</small></div>
  </div>
}

const data = [
  ['Two Sum', 'Array,Hash Table', 'Easy', 'Amazon'], ['Valid Parentheses', 'Stack,String', 'Easy', 'Google'],
  ['Count Subarrays With Sum K', 'Array,Hash Table', 'Medium', 'Microsoft'], ['Longest Substring Without Repeats', 'String,Sliding Window', 'Medium', 'Amazon'],
  ['Number of Islands', 'Graph,BFS', 'Medium', 'Google'], ['Coin Change', 'Dynamic Programming', 'Medium', 'TCS'],
  ['Merge k Sorted Lists', 'Linked List,Heap', 'Hard', 'Microsoft'], ['N-Queens', 'Backtracking', 'Hard', 'Infosys'],
  ['Binary Tree Level Order', 'Tree,BFS', 'Medium', 'Zoho'], ['Search in Rotated Array', 'Array,Binary Search', 'Medium', 'TCS']
]
export const companies = ['Google', 'Amazon', 'Microsoft', 'TCS', 'Infosys', 'Zoho', 'Meta', 'Adobe', 'Accenture']

export function Problems() {
  const [q, setQ] = useState(''), [level, setLevel] = useState(''), [co, setCo] = useState('')
  const [saved, setSaved] = useState(() => load('saved') || []), [topic, setTopic] = useState('')
  useEffect(() => { try { localStorage.setItem('saved', JSON.stringify(saved)) } catch {} }, [saved])
  const list = data.filter(([n, t, d, c]) => n.toLowerCase().includes(q.toLowerCase()) && (!level || d === level) && (!co || c === co) && (!topic || t.split(',').includes(topic)))
  return <main className="split">
    <div>
      <div className="row">
        <input placeholder="Search problems" value={q} onChange={e => setQ(e.target.value)} />
        <select value={level} onChange={e => setLevel(e.target.value)}><option value="">All difficulties</option><option>Easy</option><option>Medium</option><option>Hard</option></select>
        <select aria-label="Topic" value={topic} onChange={e => setTopic(e.target.value)}><option value="">All topics</option>{[...new Set(data.flatMap(x => x[1].split(',')))].map(x => <option key={x}>{x}</option>)}</select>
      </div>
      <div className="scroll"><table>
        <thead><tr><th>Problem</th><th>Topic</th><th>Difficulty</th><th>List</th></tr></thead>
        <tbody>{list.map(([n, t, d]) => <tr key={n}>
          <td><a href="#solve">{n}</a>{n.startsWith('Count') && load('solved') && <b className="up"> ✓ Solved</b>}</td>
          <td>{t.split(',').map(x => <span className="tag" key={x}>{x}</span>)}</td>
          <td><span className={'tag ' + d}>{d}</span></td>
          <td><button aria-label={'Save ' + n} onClick={() => setSaved(s => s.includes(n) ? s.filter(x => x !== n) : [...s, n])}>{saved.includes(n) ? '✓' : '+'}</button></td>
        </tr>)}</tbody>
      </table></div>
      {!list.length && <p>No problems match. Clear a filter to see more.</p>}
    </div>
    <aside>
      <section><h3>Your progress</h3><Ring parts={[[15, 'var(--ok)'], [12, 'var(--warn)'], [8, 'var(--error)']]} label="371" sub="of 935" />
        <div className="row spread"><span>136/273<br />Easy</span><span>108/409<br />Medium</span><span>127/253<br />Hard</span></div></section>
      <section><h3>Popular companies</h3>{companies.map(c => <button key={c} className={co === c ? 'chip on' : 'chip'} onClick={() => setCo(co === c ? '' : c)}>{c}</button>)}</section>
    </aside>
  </main>
}
