import { useCallback, useState } from 'react'
import './styles.css'

import { chapters } from './data/letter.js'
import Cover from './components/Cover.jsx'
import Credits from './components/Credits.jsx'
import Plane from './components/Plane.jsx'
import Book from './components/Book.jsx'
import Question from './components/Question.jsx'

/**
 * Guion completo. Los intermedios del plano XY van intercalados
 * entre los capitulos, no en una seccion aparte.
 */
const scenes = [
  { type: 'cover' },
  { type: 'credits' },

  {
    type: 'plane',
    figure: 'libro',
    caption: 'Toda historia empieza en una página en blanco.',
  },
  { type: 'chapter', id: 'i' },
  { type: 'chapter', id: 'ii' },
  { type: 'chapter', id: 'iii' },

  {
    type: 'plane',
    figure: 'signos',
    caption: 'Dos signos que no deberían, y aun así.',
  },
  { type: 'chapter', id: 'iv' },
  { type: 'chapter', id: 'v' },

  {
    type: 'plane',
    figure: 'musica',
    caption: 'Hay canciones que volvieron a mi playlist por tu culpa.',
  },
  { type: 'chapter', id: 'vi' },
  { type: 'chapter', id: 'vii' },

  // el corazon recien aqui: ya no es spoiler, es conclusion
  {
    type: 'plane',
    figure: 'corazon',
    caption: 'Y al final la función siempre daba lo mismo.',
  },
  { type: 'chapter', id: 'viii' },

  {
    type: 'plane',
    figure: 'abrazo',
    caption: 'Eso era todo lo que tenía guardado.',
    hold: 8000,
  },
  { type: 'question' },
]

const chapterScenes = scenes.filter((s) => s.type === 'chapter')

export default function App() {
  const [i, setI] = useState(0)
  const scene = scenes[i]

  const next = useCallback(() => setI((n) => Math.min(n + 1, scenes.length - 1)), [])
  const prev = useCallback(() => setI((n) => Math.max(n - 1, 0)), [])

  function render() {
    switch (scene.type) {
      case 'cover':
        return <Cover onEnter={next} />

      case 'credits':
        return <Credits onDone={next} />

      case 'plane':
        return (
          <Plane
            key={i}
            figure={scene.figure}
            caption={scene.caption}
            hold={scene.hold}
            onDone={next}
          />
        )

      case 'chapter': {
        const chapter = chapters.find((c) => c.id === scene.id)
        const idx = chapterScenes.findIndex((s) => s.id === scene.id)
        return (
          <Book
            key={chapter.id}
            chapter={chapter}
            index={idx}
            total={chapterScenes.length}
            onPrev={prev}
            onNext={next}
          />
        )
      }

      case 'question':
        return <Question />

      default:
        return null
    }
  }

  return <main className="app">{render()}</main>
}
