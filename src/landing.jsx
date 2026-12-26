import React, { useState } from 'react'

const tests = Array.from({ length: 96 }, (_, i) => {
  const shift = i % 9 === 0 ? 3000 : i % 4 === 0 ? 150 : 0
  return Array.from({ length: 3 + i % 4 }, (_, j) => ((i * 37 + j * 91) % 200) - 100 - shift)
})
const fixes = [['0', () => 0], ['nums[0]', a => a[0]], ['-1000', () => -1000]]

function Challenge() {
  const [pick, setPick] = useState(null)
  const results = pick === null ? [] : tests.map(a => a.reduce((best, n) => n > best ? n : best, fixes[pick][1](a)) === Math.max(...a))
  const passed = results.filter(Boolean).length
  return <section className="challenge">
    <div>
      <p>This should return the largest number. What goes in the blank?</p>
      <pre>{`function largest(nums) {\n  let best = ${pick === null ? '____' : fixes[pick][0]};\n  for (const n of nums)\n    if (n > best) best = n;\n  return best;\n}`}</pre>
      <div className="row">{fixes.map(([label], i) => <button key={label} className={pick === i ? 'on' : ''} onClick={() => setPick(i)}>{label}</button>)}</div>
    </div>
    <div>
      <div className="cells" aria-hidden="true">{tests.map((_, i) => <i key={i} className={pick === null ? '' : results[i] ? 'pass' : 'fail'} style={{ transitionDelay: i * 8 + 'ms' }} />)}</div>
      <h2 role="status" className={pick === null ? '' : passed === 96 ? 'up' : 'down'}>{pick === null ? '96 tests waiting' : passed === 96 ? 'Accepted' : 'Wrong answer'}</h2>
      <p>{pick === null ? 'Choose an answer to run them.' : `${passed} of 96 tests passed.`}</p>
    </div>
  </section>
}

export function Landing() {
  return <main>
    <header className="hero">
      <h1>Prove it runs.</h1>
      <p>Practise problems, rehearse interviews and climb the ranks. Start with this one.</p>
    </header>
    <Challenge />
    <div className="index">{[['problems', 'Practise', 'Problems filtered by topic, difficulty and company.'], ['interview', 'Interview', 'Timed problem sets in three interviewer styles. AI feedback is coming soon.'],
      ['dashboard', 'Progress', 'Your streak, rating and topic mastery on one screen.'], ['leaderboard', 'Compete', 'Weekly, monthly and all-time rankings.']].map(([to, title, text]) =>
      <a key={to} href={'#' + to}><h2>{title}</h2><p>{text}</p></a>)}</div>
    {[['Which languages can I run?', 'JavaScript runs today. Java, Python and C++ are coming soon.'], ['Do hints give away the answer?', 'They unlock one at a time. The full solution is only in the fifth.']].map(([q, a]) =>
      <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    <div className="cta"><h2>Ready for a harder one?</h2><a className="btn green" href="#solve">Solve today’s challenge</a></div>
  </main>
}

export function SignIn({ onSignIn }) {
  const [isNew, setNew] = useState(true)
  const submit = e => { e.preventDefault(); const f = new FormData(e.target); onSignIn(f.get('name') || f.get('email').split('@')[0]) }
  return <main className="auth"><section><form onSubmit={submit}>
    <h2>{isNew ? 'Create your account' : 'Welcome back'}</h2>
    {isNew && <label>Name<input name="name" autoComplete="name" required /></label>}
    <label>Email<input name="email" type="email" autoComplete="email" required /></label>
    <label>Password<input name="password" type="password" minLength="8" required /></label>
    <button className="green">{isNew ? 'Create account' : 'Sign in'}</button>
    <button type="button" onClick={() => setNew(!isNew)}>{isNew ? 'I already have an account' : 'I need an account'}</button>
  </form></section></main>
}
