import { ArrowRight } from 'lucide-react'
import { AbasDeAgua } from '@/components/AbasDeAgua/AbasDeAgua'
import { BotaoDeAgua } from '@/components/BotaoDeAgua/BotaoDeAgua'
import { FalarComPessoa } from '@/components/FalarComPessoa/FalarComPessoa'
import { MontadorDePacote } from '@/components/MontadorDePacote/MontadorDePacote'
import { useCarrosselDePlanos } from '@/hooks/useCarrosselDePlanos'
import { useFamiliasDePacotes } from '@/hooks/useFamiliasDePacotes'
import { produtoPlanosStyles as s } from './ProdutoPlanos.styles'
import type { ProdutoPlanosProps } from './ProdutoPlanos.types'

// Só JSX: os pacotes de um produto, em abas de água (uma por família: BotAí e
// Boraí), e embaixo o "Monte seu pacote". Na tela larga, os cartões crescem
// para encher a linha: o botão de cada um sobe enchendo de água no
// hover/foco (no lugar, uma dica discreta). No celular, fila que desliza
// (useCarrosselDePlanos): só o cartão do centro mostra o botão.
export function ProdutoPlanos({
  id,
  selo,
  titulo,
  descricao,
  rotuloDasAbas,
  familias,
  montador,
  nota,
  pessoa,
}: ProdutoPlanosProps) {
  const abas = useFamiliasDePacotes(familias.map((familia) => familia.id))
  const familia = familias.find((item) => item.id === abas.ativa) ?? familias[0]
  const recomendado = Math.max(
    0,
    familia.pacotes.findIndex((pacote) => pacote.destaque),
  )
  const fila = useCarrosselDePlanos(recomendado, familia.id)
  const quatro = familia.pacotes.length > 6

  return (
    <section id={id} className={s.raiz} aria-label={selo}>
      <div className={s.luz} aria-hidden="true" />
      <div className={s.miolo}>
        <header className={s.cabecalho}>
          <p className={s.selo}>{selo}</p>
          <h2 className={s.titulo}>{titulo}</h2>
          <p className={s.descricao}>{descricao}</p>
        </header>
        <div className={s.abas}>
          <AbasDeAgua
            rotulo={rotuloDasAbas}
            abas={familias.map((item) => ({
              id: item.id,
              titulo: item.titulo,
            }))}
            ativa={familia.id}
            aoEscolher={abas.escolher}
            aoTeclar={abas.teclar}
          />
        </div>
        <div
          id={`painel-${familia.id}`}
          role="tabpanel"
          aria-labelledby={`aba-${familia.id}`}
          className={s.painel}
        >
          <p className={s.faixa}>
            <strong className={s.faixaTitulo}>{familia.faixa.titulo}</strong>{' '}
            {familia.faixa.texto}
          </p>
          <div ref={fila.trilhoRef} className={s.grade}>
            {familia.pacotes.map((pacote, i) => {
              const destaque = pacote.destaque ?? false
              return (
                <article
                  key={pacote.nome}
                  className={s.plano({ destaque, quatro })}
                  data-centro={i === fila.atual}
                >
                  <div className={s.topo}>
                    <h3 className={s.nome}>{pacote.nome}</h3>
                    <p className={s.paraQuem}>{pacote.paraQuem}</p>
                  </div>
                  <div className={s.valor}>
                    {pacote.prefixo ? (
                      <p className={s.prefixo}>{pacote.prefixo}</p>
                    ) : null}
                    <p className={s.linhaPreco}>
                      <span className={s.preco}>{pacote.preco}</span>
                      <span className={s.periodo}>{pacote.periodo}</span>
                    </p>
                    {pacote.foraDoBorai && familia.comissao ? (
                      <p className={s.fora}>
                        {familia.comissao.foraDoBorai}{' '}
                        <del className={s.foraValor}>{pacote.foraDoBorai}</del>
                      </p>
                    ) : null}
                  </div>
                  {pacote.comissao && familia.comissao ? (
                    <div className={s.comissao}>
                      <p className={s.realce}>
                        {familia.comissao.rotulo} {pacote.comissao}
                      </p>
                      <p className={s.comissaoNota}>{familia.comissao.nota}</p>
                    </div>
                  ) : null}
                  <ul className={s.itens}>
                    {pacote.itens.map((item) => (
                      <li key={item} className={s.item}>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className={s.acao}>
                    <span className={s.dica} aria-hidden="true">
                      {pacote.acao.rotulo}
                      <ArrowRight className={s.dicaSeta} />
                    </span>
                    <div className={s.botao}>
                      <BotaoDeAgua
                        rotulo={pacote.acao.rotulo}
                        href={pacote.acao.href}
                        variante={destaque ? 'cheio' : 'vidro'}
                      />
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
          <div className={s.pontos}>
            {familia.pacotes.map((pacote, i) => (
              <button
                key={pacote.nome}
                type="button"
                className={s.ponto({ ativo: i === fila.atual })}
                aria-label={pacote.nome}
                aria-current={i === fila.atual}
                onClick={() => fila.irPara(i)}
              />
            ))}
          </div>
        </div>
        <MontadorDePacote {...montador} />
        <p className={s.nota}>{nota}</p>
        {pessoa ? <FalarComPessoa {...pessoa} /> : null}
      </div>
    </section>
  )
}
