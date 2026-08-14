/**
 * Portada / "identifiquese".
 * La respuesta correcta es el indice en `correct`.
 * Si una pregunta tiene todas las opciones correctas, pon correct: 'any'.
 */

export const questions = [
  {
    id: 'libro',
    label: 'Su libro favorito',
    options: ['Los 3 mosqueteros', 'El visitante', 'Boulevard', 'El campamento'],
    correct: 3,
  },
  {
    id: 'color',
    label: 'Su color favorito',
    options: ['Azul / celeste', 'Negro', 'Rojo', 'Verde'],
    correct: 0,
  },
  {
    id: 'hobby',
    label: 'Su hobby favorito',
    options: ['Bailar', 'Cocinar', 'Diseñar el polo de la fibra', 'Leer'],
    correct: 3,
  },
  {
    id: 'lugar',
    label: 'Su lugar favorito',
    options: ['La universidad', 'Tu cuarto', 'La calle', 'La ciudad'],
    correct: 1,
  },
  {
    id: 'signo',
    label: 'Su signo',
    options: ['Libra', 'Libra', 'Libra', '¿Por qué eres libra?'],
    correct: 'any',
  },
]

/** Mensajitos cuando algo no calza. Nunca "incorrecto", y siempre
 *  apuntando a la puerta de abajo para que nadie se quede trabado. */
export const nudges = [
  'Mmm, algo de ahí no eres tú del todo jsjsj. Igual no importa: dale al botón de abajo y entras.',
  'Ya, esto es culpa mía por ponerme exigente. Abajo tienes la puerta abierta →',
  'Ok, oficialmente me rindo antes que tú. Abajo, el botón. Pasa nomás.',
]

export const mercy = 'Déjame abrirte la puerta'
