import { ArrowUpRight, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { CamadaDeSetas, SetaViva } from '@/components/SetaViva/SetaViva'
import { TelaDeApp } from '@/components/TelaDeApp/TelaDeApp'
import { useAcendeNaHora } from '@/hooks/useAcendeNaHora'
import { useEntraAoVer } from '@/hooks/useEntraAoVer'
import { conversaDeExemploStyles as s } from './ConversaDeExemplo.styles'
import type { ConversaDeExemploProps } from './ConversaDeExemplo.types'

const ordem = (i: number) => Math.min(i, 5) as 0 | 1 | 2 | 3 | 4 | 5

// Só JSX: uma conversa de exemplo com o Especialista. As falas entram uma a uma
// quando a janela aparece na tela (useEntraAoVer).
export function ConversaDeExemplo({
  id,
  selo,
  titulo,
  descricao,
  fonte,
  chat,
  falas,
  app,
}: ConversaDeExemploProps) {
  const janelaRef = useEntraAoVer<HTMLDivElement>()
  // Quando a fala com o pedido chega, a seta leva o pedido até o app.
  const comPedido = falas.findIndex((fala) => fala.pedido)
  const pedido = falas[comPedido]?.pedido
  const chegada = comPedido * 0.85 + 1.2
  const janelaDoChat = useRef<HTMLElement>(null)
  const telaDoApp = useRef<HTMLDivElement>(null)
  const [setaAcesa] = useAcendeNaHora(janelaRef, [chegada])

  return (
    <section id={id} className={s.raiz} aria-label={selo}>
      <div className={s.luz} aria-hidden="true" data-paralaxe="0.5" />
      <div className={s.miolo}>
        <div className={s.texto}>
          <p className={s.selo}>{selo}</p>
          <h2 className={s.titulo}>{titulo}</h2>
          <p className={s.descricao}>{descricao}</p>
          <a
            className={s.fonte}
            href={fonte.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {fonte.rotulo}
            <ArrowUpRight className={s.fonteIcone} aria-hidden="true" />
          </a>
        </div>
        <div ref={janelaRef} className={s.palco}>
          <figure
            ref={janelaDoChat}
            className={s.janela}
            aria-label={chat.descricao}
          >
            <div className={s.topo}>
              <span className={s.avatar} aria-hidden="true">
                <Sparkles className={s.avatarIcone} />
              </span>
              <div>
                <p className={s.nome}>{chat.titulo}</p>
                <p className={s.status}>{chat.status}</p>
              </div>
            </div>
            <div className={s.falas}>
              {falas.map((fala, i) => (
                <div
                  key={fala.texto}
                  className={s.fala({ de: fala.de, ordem: ordem(i) })}
                >
                  <div className={s.balao({ de: fala.de })}>
                    <p>{fala.texto}</p>
                    {fala.passos ? (
                      <ol className={s.passos}>
                        {fala.passos.map((passo, n) => (
                          <li key={passo} className={s.passo}>
                            <span className={s.numero}>{n + 1}</span>
                            {passo}
                          </li>
                        ))}
                      </ol>
                    ) : null}
                    {fala.pedido ? (
                      <p className={s.caixa({ tipo: 'pedido' })}>
                        <span className={s.caixaRotulo({ tipo: 'pedido' })}>
                          {chat.rotuloPedido}
                        </span>
                        “{fala.pedido}”
                      </p>
                    ) : null}
                    {fala.cuidado ? (
                      <p className={s.caixa({ tipo: 'cuidado' })}>
                        <span className={s.caixaRotulo({ tipo: 'cuidado' })}>
                          {chat.rotuloCuidado}
                        </span>
                        {fala.cuidado}
                      </p>
                    ) : null}
                    {fala.botao ? (
                      <span className={s.botao}>{fala.botao}</span>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </figure>
          {app && pedido ? (
            <>
              <div className={s.vao} aria-hidden="true" />
              <div ref={telaDoApp}>
                <TelaDeApp {...app} pedido={pedido} atraso={chegada + 0.6} />
              </div>
              <CamadaDeSetas>
                <SetaViva
                  de={() => janelaDoChat.current}
                  para={() => telaDoApp.current}
                  acesa={setaAcesa ?? false}
                />
              </CamadaDeSetas>
            </>
          ) : null}
        </div>
      </div>
    </section>
  )
}
