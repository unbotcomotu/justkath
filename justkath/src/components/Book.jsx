import { useState } from 'react'
import Veil from './Veil.jsx'

/**
 * App le pasa key={chapter.id}, asi que cada capitulo se monta de cero:
 * empieza arriba del todo y con el texto velado otra vez.
 */
export default function Book({ chapter, index, total, onPrev, onNext }) {
  const [revealAll, setRevealAll] = useState(false)

  const litany = chapter.mode === 'litany'

  return (
    <section className="book">
      <article className="spread">
        <header className="chapter__head">
          <div className="chapter__numeral">Capítulo {chapter.numeral}</div>
          <h2 className="chapter__title">{chapter.title}</h2>
          <div className="chapter__rule orn">❦</div>
        </header>

        <div
          className={
            'chapter__body' + (litany ? ' litany' : ' chapter__body--drop')
          }
        >
          {chapter.paragraphs.map((p, i) => (
            <Veil key={i} text={p} forced={revealAll} />
          ))}

          {chapter.backpack && (
            <div className="backpack">
              <p className="backpack__intro">{chapter.backpack.intro}</p>
              {chapter.backpack.items.map((it, i) => (
                <div className="backpack__item" key={i}>
                  <span className="backpack__n">({i + 1})</span>
                  <Veil text={it} forced={revealAll} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="folio">
          {index + 1} · {total}
        </div>
      </article>

      <nav className="bookbar">
        <span className="hint">
          {revealAll ? (
            'Ya está todo a la vista.'
          ) : (
            <>
              <span className="hint--hover">
                Pasa el mouse por encima del texto para que se aclare.
              </span>
              <span className="hint--tap">
                Toca cada párrafo para que se aclare.
              </span>
            </>
          )}
        </span>

        <div className="bookbar__nav">
          <button className="pager" onClick={onPrev} disabled={index === 0}>
            ← anterior
          </button>
          <button className="pager" onClick={() => setRevealAll(true)}>
            revelar todo
          </button>
          <button className="pager" onClick={onNext}>
            {index === total - 1 ? 'terminar →' : 'siguiente →'}
          </button>
        </div>
      </nav>
    </section>
  )
}
