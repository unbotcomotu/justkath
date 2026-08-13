import { useState } from 'react'
import { question } from '../data/letter.js'

const LAST = question.noStates.length - 1

/**
 * Un salto que se note, pero sin irse al otro extremo de la pantalla:
 * siempre dentro del recuadro y siempre lejos de donde estaba.
 */
const RANGO_X = 230
const RANGO_Y = 90
const SALTO_MINIMO = 190

function jump(prev) {
  for (let i = 0; i < 24; i++) {
    const dx = Math.round((Math.random() * 2 - 1) * RANGO_X)
    const dy = Math.round((Math.random() * 2 - 1) * RANGO_Y)
    if (Math.hypot(dx - prev.dx, dy - prev.dy) > SALTO_MINIMO) return { dx, dy }
  }
  // si no encontro nada, al lado opuesto y listo
  return { dx: -prev.dx || RANGO_X, dy: -prev.dy || RANGO_Y }
}

export default function Question() {
  const [step, setStep] = useState(0)
  const [pos, setPos] = useState({ dx: 0, dy: 0 })
  const [answer, setAnswer] = useState(null)

  function dodge() {
    if (step >= LAST) return
    setStep((s) => s + 1)
    setPos(jump)
  }

  if (answer === 'si') {
    return (
      <section className="ask">
        <div className="ask__inner answer">
          <h2 className="answer__title">Entonces ya está.</h2>
          <p className="answer__text">
            Ahora dímelo tú, que quiero escucharlo sin pantalla de por medio.
            Aquí estaré, con la mochila lista.
          </p>
        </div>
      </section>
    )
  }

  if (answer === 'espera') {
    return (
      <section className="ask">
        <div className="ask__inner answer">
          <h2 className="answer__title">Gracias por ser sincera.</h2>
          <p className="answer__text">
            No cambia nada de lo que te escribí, y no te voy a apurar. Sigo por
            aquí, y sigo pasándote las páginas.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="ask">
      <div className="ask__inner">
        <h2 className="ask__prompt">{question.prompt}</h2>

        <div className="ask__buttons">
          <button className="ask__yes" onClick={() => setAnswer('si')}>
            {question.yes}
          </button>

          <button
            className="ask__no"
            style={{ transform: `translate(${pos.dx}px, ${pos.dy}px)` }}
            onMouseEnter={dodge}
            onClick={() => (step >= LAST ? setAnswer('espera') : dodge())}
          >
            {question.noStates[step]}
          </button>
        </div>
      </div>
    </section>
  )
}
