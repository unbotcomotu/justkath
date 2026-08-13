import { useCallback, useEffect, useRef, useState } from 'react'
import { credits } from '../data/letter.js'

const HOLD = 3200
const FADE = 800

export default function Credits({ onDone }) {
  const [i, setI] = useState(0)
  const [out, setOut] = useState(false)

  // que el final y el boton "saltar" no avancen dos veces
  const spent = useRef(false)
  const done = useCallback(() => {
    if (spent.current) return
    spent.current = true
    onDone()
  }, [onDone])

  useEffect(() => {
    const a = setTimeout(() => setOut(true), HOLD)
    const b = setTimeout(() => {
      if (i + 1 >= credits.length) done()
      else {
        setOut(false)
        setI(i + 1)
      }
    }, HOLD + FADE)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [i, done])

  return (
    <section className="credits">
      <p className={`credits__line${out ? ' credits__line--out' : ''}`} key={i}>
        {credits[i]}
      </p>
      <button className="skip" onClick={done}>
        saltar →
      </button>
    </section>
  )
}
