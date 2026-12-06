import { Send, Sparkles } from 'lucide-react'
import { BotaoDeAgua } from '@/components/BotaoDeAgua/BotaoDeAgua'
import { TituloQueGira } from '@/components/TituloQueGira/TituloQueGira'
import { useEntraAoVer } from '@/hooks/useEntraAoVer'
import { useObjetoFlutuante } from '@/hooks/useObjetoFlutuante'
import { usePuloNaTroca } from '@/hooks/usePuloNaTroca'
import { useTelaDaVez } from '@/hooks/useTelaDaVez'
import { produtoAberturaStyles as s } from './ProdutoAbertura.styles'
import type { ProdutoAberturaProps } from './ProdutoAbertura.types'

const ordem = (i: number) => Math.min(i, 3) as 0 | 1 | 2 | 3

// Só JSX: abertura da aba do Especialista, com uma tela de conversa de trabalho
// desenhada em CSS (as falas entram uma a uma quando a tela aparece). Quando
// cada palavra do título tem a sua conversa, a tela troca junto com ela
// (useTelaDaVez) e a conversa nova entra de novo, fala por fala.
export function ProdutoAbertura({
  selo,
  titulo,
  apoio,
  acoes,
  garantias,
  tela: telaPadrao,
  telas,
}: ProdutoAberturaProps) {
  const telaRef = useEntraAoVer<HTMLDivElement>()
  const palcoRef = useObjetoFlutuante<HTMLElement>()
  const { tela, chave, cenas, vez, trocou, aoTrocar, intervaloMs } =
    useTelaDaVez(telaPadrao, telas)
  const cena = trocou ? s.cenaNova : undefined
  const boiaRef = usePuloNaTroca<HTMLDivElement>(chave)

  return (
    <section className={s.raiz} aria-label={selo}>
      <div className={s.fundo} aria-hidden="true" data-paralaxe="0.5" />
      <div className={s.corrente} aria-hidden="true" data-paralaxe="0.3" />
      <div className={s.miolo}>
        <div className={s.texto} data-paralaxe="0.1">
          <p className={s.selo}>{selo}</p>
          {Array.isArray(titulo) ? (
            <h1 className={s.titulo}>
              {titulo.map((linha) => (
                <span
                  key={linha.texto}
                  className={s.linha({ destaque: linha.destaque ?? false })}
                >
                  {linha.texto}
                </span>
              ))}
            </h1>
          ) : (
            <TituloQueGira
              {...titulo}
              className={s.titulo}
              aoTrocar={aoTrocar}
              intervaloMs={intervaloMs}
            />
          )}
          <p className={s.apoio}>{apoio}</p>
          <div className={s.acoes}>
            {acoes.map((acao) => (
              <BotaoDeAgua key={acao.href} {...acao} />
            ))}
          </div>
          <ul className={s.garantias}>
            {garantias.map((garantia) => (
              <li key={garantia} className={s.garantia}>
                {garantia}
              </li>
            ))}
          </ul>
        </div>

        <figure
          ref={palcoRef}
          data-paralaxe="-0.08"
          className={s.palco}
          aria-label={tela.descricao}
        >
          <div className={s.poca} aria-hidden="true" />
          <div ref={boiaRef} className={s.boia}>
            <div ref={telaRef} className={s.tela}>
              <div className={s.vidro} aria-hidden="true" />
              <div className={s.brilho} aria-hidden="true" />
              <div className={s.trilho} aria-hidden="true">
                <div className={s.pontos}>
                  <span className={s.ponto} />
                  <span className={s.ponto} />
                  <span className={s.ponto} />
                </div>
                {tela.canais.map((canal) => (
                  <span
                    key={`${chave}-${canal.nome}`}
                    className={`${s.canal({ ativo: canal.ativo ?? false })} ${cena ?? ''}`}
                  >
                    {canal.nome}
                  </span>
                ))}
              </div>
              <div className={s.conversa}>
                <div
                  key={`topo-${chave}`}
                  className={`${s.topo} ${cena ?? ''}`}
                >
                  <span className={s.avatar} aria-hidden="true">
                    <Sparkles className={s.avatarIcone} />
                  </span>
                  <div>
                    <p className={s.nome}>{tela.titulo}</p>
                    <p className={s.status}>{tela.status}</p>
                  </div>
                </div>
                <div className={s.falas}>
                  {cenas.map((daCena, c) => (
                    <div
                      // a da vez remonta a cada troca: as falas entram de novo
                      key={c === vez ? `agora-${chave}` : `cena-${c}`}
                      className={`${s.cena} ${c === vez ? (cena ?? '') : s.cenaOculta}`}
                      aria-hidden={c === vez ? undefined : true}
                    >
                      {daCena.falas.map((fala, i) => (
                        <div
                          key={fala.texto}
                          className={s.fala({ de: fala.de, ordem: ordem(i) })}
                        >
                          <span className={s.autor}>{fala.autor}</span>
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
                              <p className={s.pedido}>
                                <span className={s.pedidoRotulo}>
                                  {daCena.rotuloPedido}
                                </span>
                                “{fala.pedido}”
                              </p>
                            ) : null}
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
                <div className={s.campo} aria-hidden="true">
                  {tela.campo}
                  <span className={s.enviar}>
                    <Send className={s.enviarIcone} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </figure>
      </div>
    </section>
  )
}
