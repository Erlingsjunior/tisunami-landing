import { useFundoVivo } from '@/hooks/useFundoVivo'
import { fundoVivoStyles as s } from './FundoVivo.styles'
import type { FundoVivoProps } from './FundoVivo.types'

// Só JSX: o mar profundo vivo atrás da página (aurora e plâncton em WebGL).
// O desenho mora em src/lib/fundo e o hook liga tudo.
export function FundoVivo(_: FundoVivoProps) {
  const fundo = useFundoVivo()
  return (
    <div className={s.raiz} aria-hidden="true">
      <canvas ref={fundo.canvasRef} className={s.canvas} />
    </div>
  )
}
