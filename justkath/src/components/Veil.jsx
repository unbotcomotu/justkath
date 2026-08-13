import { useState } from 'react'

/**
 * Parsea el marcado [[texto|nota]] y devuelve nodos de React.
 */
function parse(text) {
  const nodes = []
  const re = /\[\[([^|\]]+)\|([^\]]+)\]\]/g
  let last = 0
  let m
  let key = 0

  while ((m = re.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index))
    nodes.push(
      <span className="fn" key={key++} tabIndex={0}>
        {m[1]}
        <span className="fn__note" role="note">
          {m[2]}
        </span>
      </span>
    )
    last = m.index + m[0].length
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

/**
 * Parrafo difuminado. Se aclara al pasar el mouse (o al tocarlo)
 * y se queda claro, para que pueda releer sin pelear con la pagina.
 */
export default function Veil({ text, forced = false }) {
  const [on, setOn] = useState(false)
  const shown = on || forced

  return (
    <p
      className={`veil${shown ? ' veil--on' : ''}`}
      onMouseEnter={() => setOn(true)}
      onFocus={() => setOn(true)}
      onClick={() => setOn(true)}
      tabIndex={0}
    >
      {parse(text)}
    </p>
  )
}
