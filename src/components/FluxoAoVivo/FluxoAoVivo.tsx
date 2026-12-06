import type { CSSProperties } from 'react'
import { Fragment, useRef } from 'react'
import { CamadaDeSetas, SetaViva } from '@/components/SetaViva/SetaViva'
import { TelaDeApp } from '@/components/TelaDeApp/TelaDeApp'
import { useAcendeNaHora } from '@/hooks/useAcendeNaHora'
import { useEntraAoVer } from '@/hooks/useEntraAoVer'
import { fluxoAoVivoStyles as s } from './FluxoAoVivo.styles'
import type { FluxoAoVivoProps } from './FluxoAoVivo.types'

/** Segundos entre uma etapa e a próxima. */
const PASSO = 1.4
const em = (segundos: number) =>
  ({ '--atraso': `${segundos.toFixed(2)}s` }) as CSSProperties

// Só JSX: o caminho de uma dúvida, tela por tela, ligadas por setas vivas
// curvas (SetaViva). O tempo das telas vem do atraso (CSS, useEntraAoVer);
// cada seta acende na sua vez (useAcendeNaHora).
export function FluxoAoVivo({ descricao, etapas }: FluxoAoVivoProps) {
  const raizRef = useEntraAoVer<HTMLDivElement>()
  const etapasRef = useRef<(HTMLDivElement | null)[]>([])
  const acesas = useAcendeNaHora(
    raizRef,
    etapas.slice(1).map((_, i) => (i + 1) * PASSO - 0.5),
  )

  return (
    <div ref={raizRef} className={s.raiz} role="img" aria-label={descricao}>
      {etapas.map((etapa, i) => {
        const t = i * PASSO
        const tela = etapa.tela
        return (
          <Fragment key={etapa.rotulo}>
            {i > 0 ? <div className={s.vao} aria-hidden="true" /> : null}
            <div
              ref={(el) => {
                etapasRef.current[i] = el
              }}
              className={s.etapa}
              style={em(t)}
            >
              <p className={s.rotulo}>
                <span className={s.numero}>{i + 1}</span>
                {etapa.rotulo}
              </p>
              {tela.tipo === 'app' ? (
                <TelaDeApp {...tela} atraso={t + 0.3} />
              ) : (
                <div className={s.tela}>
                  {tela.tipo === 'pergunta' ? (
                    <>
                      <span className={s.autor}>{tela.autor}</span>
                      <p className={s.pergunta} style={em(t + 0.3)}>
                        {tela.texto}
                        <span className={s.cursor} />
                      </p>
                    </>
                  ) : null}
                  {tela.tipo === 'resposta' ? (
                    <>
                      <span className={s.autor}>{tela.autor}</span>
                      <ol className={s.passos}>
                        {tela.passos.map((passo, n) => (
                          <li
                            key={passo}
                            className={s.passo}
                            style={em(t + 0.3 + n * 0.25)}
                          >
                            <span className={s.passoNumero}>{n + 1}</span>
                            {passo}
                          </li>
                        ))}
                      </ol>
                      <p
                        className={s.pedido}
                        style={em(t + 0.35 + tela.passos.length * 0.25)}
                      >
                        <span className={s.pedidoRotulo}>
                          {tela.rotuloPedido}
                        </span>
                        “{tela.pedido}”
                      </p>
                    </>
                  ) : null}
                  {tela.tipo === 'pessoa' ? (
                    <>
                      <div className={s.pessoa} style={em(t + 0.3)}>
                        <span className={s.pessoaAvatar} aria-hidden="true">
                          {tela.autor.slice(0, 1)}
                        </span>
                        <div>
                          <p className={s.pessoaNome}>{tela.autor}</p>
                          <p className={s.pessoaStatus}>{tela.status}</p>
                        </div>
                      </div>
                      <p className={s.fala} style={em(t + 0.7)}>
                        {tela.texto}
                      </p>
                    </>
                  ) : null}
                </div>
              )}
            </div>
          </Fragment>
        )
      })}
      <CamadaDeSetas>
        {etapas.slice(1).map((etapa, i) => (
          <SetaViva
            key={etapa.rotulo}
            de={() => etapasRef.current[i]}
            para={() => etapasRef.current[i + 1]}
            acesa={acesas[i] ?? false}
            lado={i % 2 === 0 ? 1 : -1}
          />
        ))}
      </CamadaDeSetas>
    </div>
  )
}
