import { useRef, useState } from 'react'
import { question } from '../data/letter.js'

const LAST = question.noStates.length - 1
const MARGEN = 10

/**
 * Un salto que se note, pero que nunca saque el boton de la pantalla:
 * el recorrido se calcula con el ancho real del recuadro y del boton,
 * asi funciona igual en laptop que en celular.
 */
function jump(prev, caja, boton) {
  if (!caja || !boton) return prev

  const maxX = Math.max(0, (caja.width - boton.width) / 2 - MARGEN)
  const maxY = Math.max(0, (caja.height - boton.height) / 2 - MARGEN)
  // en pantallas angostas conformarse con un salto mas corto
  const minimo = Math.min(190, Math.max(maxX, maxY) * 1.1)

  for (let i = 0; i < 24; i++) {
    const dx = Math.round((Math.random() * 2 - 1) * maxX)
    const dy = Math.round((Math.random() * 2 - 1) * maxY)
    if (Math.hypot(dx - prev.dx, dy - prev.dy) > minimo) return { dx, dy }
  }
  return { dx: -prev.dx, dy: -prev.dy }
}

export default function Question() {
  const [step, setStep] = useState(0)
  const [pos, setPos] = useState({ dx: 0, dy: 0 })
  const [answer, setAnswer] = useState(null)

  const caja = useRef(null)
  const boton = useRef(null)

  function dodge() {
    if (step >= LAST) return
    setStep((s) => s + 1)
    setPos((p) =>
      jump(
        p,
        caja.current?.getBoundingClientRect(),
        boton.current?.getBoundingClientRect()
      )
    )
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

        <div className="ask__buttons" ref={caja}>
          <button className="ask__yes" onClick={() => setAnswer('si')}>
            {question.yes}
          </button>

          <button
            className="ask__no"
            ref={boton}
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
