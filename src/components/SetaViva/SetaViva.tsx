import { RASTRO_DA_GOTA, useSetaViva } from '@/hooks/useSetaViva'
import { setaVivaStyles as s } from './SetaViva.styles'
import type { CamadaDeSetasProps, SetaVivaProps } from './SetaViva.types'

/**
 * A folha onde as setas são desenhadas: cobre o pai inteiro (que precisa ser
 * `relative`). Coloque uma ou mais `<SetaViva />` dentro.
 */
export function CamadaDeSetas({ children }: CamadaDeSetasProps) {
  return (
    <svg className={s.camada} aria-hidden="true">
      {children}
    </svg>
  )
}

/**
 * Seta de traço solto, como desenhada à mão, ligando dois elementos de
 * verdade da página (segue os dois quando a tela muda). A curva respira como
 * água; quando acende, a linha se desenha, uma gota de luz corre por ela com
 * um rastro e, na chegada, a ponta macia acende e um respingo se abre. Depois
 * um brilho fica correndo devagar. Com "reduzir movimento", só a curva parada.
 */
export function SetaViva(props: SetaVivaProps) {
  const { grupoRef, filtroId } = useSetaViva(props)
  const borrado = `url(#${filtroId})`
  return (
    <g ref={grupoRef} className={s.grupo}>
      <defs>
        <filter id={filtroId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
      </defs>
      <path data-parte="trilho" className={s.trilho} />
      <path
        data-parte="halo"
        pathLength={1}
        className={s.halo}
        filter={borrado}
      />
      <path data-parte="linha" pathLength={1} className={s.linha} />
      <path data-parte="brilho" pathLength={1} className={s.brilho} />
      <path data-parte="ponta" className={s.ponta} />
      <circle data-parte="respingo" r="4" className={s.respingo} />
      <circle
        data-parte="halo-gota"
        r="10"
        className={s.haloGota}
        filter={borrado}
      />
      {RASTRO_DA_GOTA.map((raio, i) => (
        <circle
          // biome-ignore lint/suspicious/noArrayIndexKey: o rastro é fixo, a ordem é a identidade
          key={i}
          data-parte="gota"
          r={raio}
          className={s.gota}
        />
      ))}
    </g>
  )
}
