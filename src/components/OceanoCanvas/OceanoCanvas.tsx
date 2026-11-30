import { useOceano } from '@/hooks/useOceano'
import { oceanoCanvasStyles as s } from './OceanoCanvas.styles'
import type { OceanoCanvasProps } from './OceanoCanvas.types'

// Só JSX. O WebGL mora em src/lib/oceano e é ligado pelo hook.
export function OceanoCanvas({ progresso = 0, aoCriar }: OceanoCanvasProps) {
  const oceano = useOceano({ progresso, aoCriar })

  return (
    <div className={s.raiz} aria-hidden="true">
      <canvas ref={oceano.canvasRef} className={s.tela} />
    </div>
  )
}
