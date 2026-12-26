import React, { useEffect, useState } from 'react'

const starters = {
  JavaScript: `function countSubarrays(nums, k) {
  let count = 0;
  for (let i = 0; i < nums.length; i++) {
    let sum = 0;
    for (let j = i; j < nums.length; j++) {
      sum += nums[j];
      if (sum === k) count++;
    }
  }
  return count;
}`,
  Java: `class Solution {
  int countSubarrays(int[] nums, int k) {
    return 0;
  }
}`,
  Python: `def count_subarrays(nums, k):
    return 0`,
  'C++': `int countSubarrays(vector<int>& nums, int k) {
    return 0;
}`
}
const better = `function countSubarrays(nums, k) {
  const seen = new Map([[0, 1]]);
  let sum = 0, count = 0;
  for (const n of nums) {
    sum += n;
    count += seen.get(sum - k) || 0;
    seen.set(sum, (seen.get(sum) || 0) + 1);
  }
  return count;
}`
const hints = ['Count contiguous runs. Negative numbers are allowed, so a sliding window fails.', 'Think about running sums and a hash map.',
  'A run ending here sums to k when an earlier running sum equals sum − k.', 'Start the map with 0 → 1. For each number, update sum, add map[sum − k], then record sum.', 'Here is a one-pass solution. Review the change below.']
const tests = [[[1, 1, 1], 2, 2], [[1, 2, 3], 3, 2], [[1, -1, 0], 0, 3], [[3, 4, 7, 2, -3, 1, 4, 2], 7, 4]]

function run(src, cases, done) {
  const body = `${src}\nonmessage = e => { try { postMessage({ got: e.data.map(([a, k]) => countSubarrays([...a], k)) }) } catch (err) { postMessage({ error: String(err) }) } }`
  const url = URL.createObjectURL(new Blob([body], { type: 'text/javascript' }))
  const w = new Worker(url)
  let timer
  const end = r => { clearTimeout(timer); w.terminate(); URL.revokeObjectURL(url); done(r) }
  timer = setTimeout(() => end({ error: 'Time limit exceeded (2 s)' }), 2000)
  w.onmessage = e => end(e.data)
  w.onerror = e => { e.preventDefault(); end({ error: e.message }) }
  w.postMessage(cases)
}

export function Solve() {
  const [lang, setLang] = useState('JavaScript'), [src, setSrc] = useState(starters)
  const [result, setResult] = useState(null), [history, setHistory] = useState([])
  const [tab, setTab] = useState('Description'), [level, setLevel] = useState(0), [left, setLeft] = useState(3600)
  useEffect(() => { const t = setInterval(() => setLeft(s => Math.max(0, s - 1)), 1000); return () => clearInterval(t) }, [])
  const judge = submit => {
    if (lang !== 'JavaScript') return setResult({ error: lang + ' support is coming soon. Switch to JavaScript to run your code.' })
    const cases = tests.slice(0, submit ? 4 : 2)
    setResult({ error: 'Running…' })
    run(src.JavaScript, cases, r => {
      const rows = r.got?.map((g, i) => ({ got: g, want: cases[i][2], ok: g === cases[i][2] }))
      const verdict = r.error || (rows.every(x => x.ok) ? (submit ? 'Accepted' : 'Sample cases passed') : 'Wrong answer')
      setResult({ rows, verdict, error: r.error })
      if (submit) {
        setHistory(h => [verdict, ...h])
        try { localStorage.setItem('subs', JSON.stringify([[verdict, new Date().toLocaleDateString()], ...JSON.parse(localStorage.getItem('subs') || '[]')].slice(0, 5))) } catch {}
        if (verdict === 'Accepted') try { localStorage.setItem('solved', '1') } catch {}
      }
    })
  }
  return <main className="ide">
    <section>
      <div className="row">{['Description', 'Submissions'].map(t => <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</div>
      {tab === 'Description' ? <>
        <h2>Count Subarrays With Sum K</h2><span className="tag Medium">Medium</span> <span className="tag">Rating 1500</span>
        <p>Given an integer array nums and an integer k, return the number of continuous subarrays whose sum equals k.</p>
        <h3>Example 1</h3><pre>nums: 1 1 1{'\n'}k: 2{'\n\n'}Output: 2</pre>
        <h3>Example 2</h3><pre>nums: 1 2 3{'\n'}k: 3{'\n\n'}Output: 2</pre>
      </> : history.length ? history.map((v, i) => <div className="case" key={i}>#{history.length - i} {v}</div>) : <p>Submit a solution to see it here.</p>}
    </section>
    <section className="editor">
      <div className="row">
        <select aria-label="Language" value={lang} onChange={e => { setLang(e.target.value); setResult(null) }}>{Object.keys(starters).map(l => <option key={l}>{l}</option>)}</select>
        <span className="timer">{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</span>
        <button onClick={() => setSrc({ ...src, [lang]: starters[lang] })}>Reset</button>
        <button onClick={() => judge(false)}>Run</button><button className="orange" onClick={() => judge(true)}>Submit</button></div>
      <div className="code"><pre aria-hidden="true">{src[lang].split('\n').map((_, i) => i + 1).join('\n')}</pre>
        <textarea aria-label="Code editor" spellCheck="false" wrap="off" value={src[lang]} onChange={e => setSrc({ ...src, [lang]: e.target.value })} /></div>
      <h3 className={result?.rows?.every(x => x.ok) ? 'up' : ''}>{result ? result.verdict || result.error : 'Tests and output'}</h3>
      {result?.rows?.map((x, i) => <div className="case" key={i}><b className={x.ok ? 'up' : 'down'}>{x.ok ? '✓' : '✗'}</b>Case {i + 1}<small>got {String(x.got)}, expected {x.want}</small></div>)}
    </section>
    <section>
      <h3>Hints</h3><p>Five hints, from a nudge to the full solution.</p>
      {hints.slice(0, level).map((h, i) => <div className="case" key={i}><b className="up">{i + 1}</b>{h}</div>)}
      {level < 5 && <p><button className="green" onClick={() => setLevel(level + 1)}>Show hint {level + 1}</button></p>}
      {level === 5 && <>
        <pre className="diff">{src.JavaScript.split('\n').map((l, i) => <div className="del" key={'d' + i}>- {l}</div>)}{better.split('\n').map((l, i) => <div className="add" key={i}>+ {l}</div>)}</pre>
        <div className="row"><button className="green" onClick={() => { setSrc({ ...src, JavaScript: better }); setLang('JavaScript'); setLevel(0) }}>Keep change</button><button onClick={() => setLevel(0)}>Reject</button></div>
      </>}
    </section>
  </main>
}
