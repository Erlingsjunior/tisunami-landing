import { useAbasDeAgua } from '@/hooks/useAbasDeAgua'
import { abasDeAguaStyles as s } from './AbasDeAgua.styles'
import type { AbasDeAguaProps } from './AbasDeAgua.types'

// Só JSX: abas dentro de uma ampola de vidro com água de verdade. A água
// (WebGL + física) escorre até a aba aberta e balança ao chegar; isso mora em
// useAbasDeAgua, src/lib/agua e src/utils/fisicaDaAgua.
export function AbasDeAgua({
  rotulo,
  abas,
  ativa,
  aoEscolher,
  aoTeclar,
  compacta = false,
}: AbasDeAguaProps) {
  const agua = useAbasDeAgua(ativa)

  return (
    <div
      ref={agua.listaRef}
      role="tablist"
      aria-label={rotulo}
      className={s.raiz}
      onKeyDown={aoTeclar}
    >
      <canvas ref={agua.canvasRef} className={s.agua} />
      <span ref={agua.reservaRef} className={s.reserva} aria-hidden="true" />
      <span className={s.brilho} aria-hidden="true" />
      {abas.map((aba) => {
        const eAtiva = aba.id === ativa
        return (
          <button
            key={aba.id}
            id={`aba-${aba.id}`}
            type="button"
            role="tab"
            aria-selected={eAtiva}
            aria-controls={`painel-${aba.id}`}
            tabIndex={eAtiva ? 0 : -1}
            className={s.aba({ ativa: eAtiva, compacta })}
            onClick={() => aoEscolher(aba.id)}
          >
            <span className={s.titulo({ compacta })}>{aba.titulo}</span>
            {aba.apoio && !compacta ? (
              <span className={s.apoio({ ativa: eAtiva })}>{aba.apoio}</span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
