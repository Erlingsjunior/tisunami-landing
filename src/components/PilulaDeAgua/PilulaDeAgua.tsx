import { usePilulaDeAgua } from '@/hooks/usePilulaDeAgua'
import { pilulaDeAguaStyles as s } from './PilulaDeAgua.styles'

// Só JSX: a água cheia da pílula (WebGL compartilhado + reserva em CSS), e o
// reflexo do vidro. Vai dentro de botões e
// controles; quem liga a água é usePilulaDeAgua.
export function PilulaDeAgua() {
  const canvasRef = usePilulaDeAgua()
  return (
    <>
      <canvas ref={canvasRef} className={s.agua} aria-hidden="true" />
      <span className={s.reserva} aria-hidden="true" />
      <span className={s.reflexo} aria-hidden="true" />
    </>
  )
}
