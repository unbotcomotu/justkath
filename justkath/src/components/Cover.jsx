import { useState } from 'react'
import { questions, nudges, mercy } from '../data/cover.js'

const EMPTY = Object.fromEntries(questions.map((q) => [q.id, '']))

export default function Cover({ onEnter }) {
  const [answers, setAnswers] = useState(EMPTY)
  const [tries, setTries] = useState(0)
  const [nudge, setNudge] = useState('')

  const complete = questions.every((q) => answers[q.id] !== '')

  function set(id, value) {
    setAnswers((a) => ({ ...a, [id]: value }))
    setNudge('')
  }

  function submit(e) {
    e.preventDefault()
    const ok = questions.every(
      (q) => q.correct === 'any' || Number(answers[q.id]) === q.correct
    )
    if (ok) {
      onEnter()
      return
    }
    const n = tries + 1
    setTries(n)
    setNudge(nudges[Math.min(n - 1, nudges.length - 1)])
  }

  return (
    <section className="cover">
      <form className="card" onSubmit={submit}>
        <div className="card__inner">
        <h1 className="card__title">Identifíquese</h1>
        <p className="card__sub">
          Solo para asegurarme de que este libro llegó a las manos correctas.
        </p>
        <div className="card__orn orn">✦ ✦ ✦</div>

        {questions.map((q) => (
          <div className="field" key={q.id}>
            <label className="field__label" htmlFor={q.id}>
              {q.label}
            </label>
            <select
              id={q.id}
              value={answers[q.id]}
              onChange={(e) => set(q.id, e.target.value)}
            >
              <option value="">—</option>
              {q.options.map((opt, i) => (
                <option key={i} value={i}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        ))}

        <p className="nudge">{nudge}</p>

        <div className="cover__actions">
          <button className="btn" type="submit" disabled={!complete}>
            Abrir el libro
          </button>

          {/* a la primera que falla ya aparece la puerta, y bien visible */}
          {tries >= 1 && (
            <button className="btn btn--door" type="button" onClick={onEnter}>
              {mercy} →
            </button>
          )}
        </div>
        </div>
      </form>
    </section>
  )
}
