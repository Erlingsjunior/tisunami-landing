/** O visitante pediu menos movimento no sistema operacional? */
export function prefereMenosMovimento() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/** Aparelho modesto: tela pequena ou poucos núcleos. Usado para aliviar o WebGL. */
export function aparelhoModesto() {
  if (typeof window === 'undefined') return false
  const poucosNucleos = (navigator.hardwareConcurrency ?? 8) <= 4
  return window.matchMedia('(max-width: 768px)').matches || poucosNucleos
}
