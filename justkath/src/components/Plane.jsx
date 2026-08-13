import { useCallback, useEffect, useRef } from 'react'

/* ------------------------------------------------------------------
   Intermedios: un plano XY donde se dibuja una funcion y aparece una
   frase. Todo son paths con stroke-dashoffset animado.
   ------------------------------------------------------------------ */

const W = 200
const H = 140

/** Corazon parametrico clasico: x = 16 sin^3 t */
function heartPath(scale = 3) {
  const pts = []
  for (let i = 0; i <= 240; i++) {
    const t = (i / 240) * Math.PI * 2
    const x = 16 * Math.sin(t) ** 3
    const y =
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t)
    // y invertida porque el viewBox crece hacia abajo
    pts.push(`${(x * scale).toFixed(2)},${(-y * scale).toFixed(2)}`)
  }
  return 'M' + pts.join(' L')
}

/** circulito como path, para poder animar el trazo */
function ring(cx, cy, r) {
  return `M ${cx - r},${cy} a ${r},${r} 0 1,0 ${r * 2},0 a ${r},${r} 0 1,0 ${-r * 2},0`
}

const LIBRA = {
  stars: [
    [-62, 6],
    [-46, -14],
    [-28, 2],
    [-44, 16],
    [-62, 22],
    [-26, 20],
  ],
  links: [
    [0, 1],
    [1, 2],
    [1, 3],
    [3, 4],
    [3, 5],
  ],
}

const PISCIS = {
  stars: [
    [26, -18],
    [40, -6],
    [56, -12],
    [68, 2],
    [58, 16],
    [40, 12],
    [30, 24],
  ],
  links: [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 1],
    [5, 6],
  ],
}

const FIGURES = {
  /* un libro abierto: la primera figura, antes de que empiece nada */
  libro: {
    label: 'capítulo cero',
    curves: [
      {
        d: 'M -2,-8 C -22,-22 -46,-24 -66,-16 L -66,16 C -46,8 -22,6 -2,20 Z',
        stroke: 'var(--papel)',
        w: 1.4,
        delay: 0,
      },
      {
        d: 'M 2,-8 C 22,-22 46,-24 66,-16 L 66,16 C 46,8 22,6 2,20 Z',
        stroke: 'var(--papel)',
        w: 1.4,
        delay: 0.35,
      },
      { d: 'M 0,-8 L 0,20', stroke: 'var(--lila-claro)', w: 1.1, delay: 0.9 },
      // renglones
      { d: 'M -56,-7 L -14,-1', stroke: 'var(--lila-claro)', w: 0.7, delay: 1.3 },
      { d: 'M -56,1 L -14,7', stroke: 'var(--lila-claro)', w: 0.7, delay: 1.5 },
      { d: 'M -56,9 L -32,13', stroke: 'var(--lila-claro)', w: 0.7, delay: 1.7 },
      { d: 'M 14,-1 L 56,-7', stroke: 'var(--lila-claro)', w: 0.7, delay: 1.4 },
      { d: 'M 14,7 L 56,1', stroke: 'var(--lila-claro)', w: 0.7, delay: 1.6 },
      { d: 'M 14,13 L 38,9', stroke: 'var(--lila-claro)', w: 0.7, delay: 1.8 },
    ],
  },

  corazon: {
    label: 'f(t) = 16 sen³ t',
    curves: [{ d: heartPath(2.7), stroke: 'var(--rosa)', w: 1.6, delay: 0 }],
  },

  signos: {
    label: 'libra · piscis',
    constellations: [LIBRA, PISCIS],
    curves: [
      {
        d: 'M -30,10 C -12,2 12,2 26,-6',
        stroke: 'var(--lila-claro)',
        w: 0.9,
        delay: 2.2,
      },
    ],
  },

  /* los tres de la playlist. Son homenajes geometricos simples,
     no los logos exactos de nadie. */
  musica: {
    label: '÷  ·  ▲▲  ·  ⬡',
    curves: [
      // Ed: el obelo, que ademas es un simbolo matematico de verdad
      { d: 'M -74,0 L -30,0', stroke: 'var(--papel)', w: 2.2, delay: 0 },
      { d: ring(-52, -15, 4.5), stroke: 'var(--papel)', w: 2.2, delay: 0.6 },
      { d: ring(-52, 15, 4.5), stroke: 'var(--papel)', w: 2.2, delay: 0.9 },

      // Avicii: los dos triangulos
      { d: 'M -19,13 L -5,-13 L 9,13 Z', stroke: 'var(--lila-claro)', w: 1.8, delay: 1.3 },
      { d: 'M -9,13 L 5,-13 L 19,13 Z', stroke: 'var(--lila-claro)', w: 1.8, delay: 1.6 },

      // Garrix: el prisma
      {
        d: 'M 52,-17 L 68,-8 L 68,10 L 52,19 L 36,10 L 36,-8 Z',
        stroke: 'var(--azul-calido)',
        w: 1.8,
        delay: 2,
      },
      { d: 'M 52,-17 L 52,1 L 36,10', stroke: 'var(--azul-calido)', w: 1.1, delay: 2.5 },
      { d: 'M 52,1 L 68,10', stroke: 'var(--azul-calido)', w: 1.1, delay: 2.7 },

      // la onda de sonido debajo de todo
      {
        d: 'M -76,44 C -58,32 -42,48 -24,36 C -6,24 10,46 28,34 C 46,22 60,42 76,32',
        stroke: 'var(--rosa)',
        w: 1,
        delay: 3,
      },
    ],
  },

  abrazo: {
    label: 'sin nombre todavía',
    curves: [
      // el chico
      { d: ring(-16, -30, 13), stroke: 'var(--papel)', w: 1.5, delay: 0 },
      {
        d: 'M -16,-17 C -21,-2 -23,22 -21,52',
        stroke: 'var(--papel)',
        w: 1.5,
        delay: 0.5,
      },
      {
        d: 'M -9,-9 C 6,-5 25,3 35,16',
        stroke: 'var(--papel)',
        w: 1.5,
        delay: 1.5,
      },
      // la chica
      { d: ring(11, -26, 12), stroke: 'var(--lila)', w: 1.5, delay: 0.25 },
      {
        d: 'M 0,-28 C -3,-10 -1,4 3,14',
        stroke: 'var(--lila-claro)',
        w: 1.2,
        delay: 0.9,
      },
      {
        d: 'M 23,-29 C 27,-10 27,4 23,16',
        stroke: 'var(--lila-claro)',
        w: 1.2,
        delay: 1,
      },
      {
        d: 'M 11,-14 C 16,2 19,26 17,52',
        stroke: 'var(--lila-claro)',
        w: 1.5,
        delay: 0.7,
      },
      {
        d: 'M 3,-11 C -8,-16 -20,-15 -29,-9',
        stroke: 'var(--lila-claro)',
        w: 1.5,
        delay: 1.9,
      },
    ],
  },
}

function Grid() {
  const lines = []
  for (let x = -90; x <= 90; x += 15) {
    lines.push(<line key={`v${x}`} x1={x} y1={-H / 2} x2={x} y2={H / 2} />)
  }
  for (let y = -60; y <= 60; y += 15) {
    lines.push(<line key={`h${y}`} x1={-W / 2} y1={y} x2={W / 2} y2={y} />)
  }
  return <g className="plane__grid">{lines}</g>
}

export default function Plane({ figure, caption, onDone, hold = 7000 }) {
  const fig = FIGURES[figure]

  // el temporizador y el click pueden coincidir: que avance una sola vez
  const spent = useRef(false)
  const done = useCallback(() => {
    if (spent.current) return
    spent.current = true
    onDone()
  }, [onDone])

  useEffect(() => {
    const t = setTimeout(done, hold)
    return () => clearTimeout(t)
  }, [done, hold])

  return (
    <section className="plane" onClick={done}>
      <div className="plane__inner">
        <p className="plane__label">{fig.label}</p>

        <svg viewBox={`${-W / 2} ${-H / 2} ${W} ${H}`} aria-hidden="true">
          <Grid />
          <line className="plane__axis" x1={-W / 2} y1="0" x2={W / 2} y2="0" />
          <line className="plane__axis" x1="0" y1={-H / 2} x2="0" y2={H / 2} />

          {fig.constellations?.map((c, ci) =>
            c.links.map(([a, b], li) => (
              <line
                key={`c${ci}l${li}`}
                x1={c.stars[a][0]}
                y1={c.stars[a][1]}
                x2={c.stars[b][0]}
                y2={c.stars[b][1]}
                stroke="var(--papel)"
                strokeWidth="0.7"
                opacity="0.75"
                className="plane__star"
                style={{ animationDelay: `${0.6 + li * 0.16 + ci * 0.9}s` }}
              />
            ))
          )}

          {fig.constellations?.map((c, ci) =>
            c.stars.map(([x, y], si) => (
              <circle
                key={`c${ci}s${si}`}
                cx={x}
                cy={y}
                r="2.1"
                fill="var(--papel)"
                className="plane__star"
                style={{ animationDelay: `${0.3 + si * 0.14 + ci * 0.9}s` }}
              />
            ))
          )}

          {fig.curves.map((c, i) => (
            <path
              key={i}
              className="plane__curve"
              d={c.d}
              pathLength="1"
              stroke={c.stroke}
              strokeWidth={c.w}
              style={{ animationDelay: `${c.delay}s` }}
            />
          ))}
        </svg>

        {caption && <p className="plane__caption">{caption}</p>}
      </div>

      <button
        className="skip"
        onClick={(e) => {
          e.stopPropagation()
          done()
        }}
      >
        continuar →
      </button>
    </section>
  )
}
