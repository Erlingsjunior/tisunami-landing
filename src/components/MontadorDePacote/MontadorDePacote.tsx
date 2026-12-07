import { Check, Plus } from 'lucide-react'
import { BotaoDeAgua } from '@/components/BotaoDeAgua/BotaoDeAgua'
import { PilulaDeAgua } from '@/components/PilulaDeAgua/PilulaDeAgua'
import { useMontadorDePacote } from '@/hooks/useMontadorDePacote'
import { formatarReais } from '@/utils/dinheiro'
import { montadorDePacoteStyles as s } from './MontadorDePacote.styles'
import type { MontadorDePacoteProps } from './MontadorDePacote.types'

// Só JSX: o "Monte seu pacote". A pessoa escolhe o tipo de negócio, liga e
// desliga as peças e vê o total na hora. Quem pensa a conta é
// useMontadorDePacote; a chave "Estou no Boraí" só aparece para quem recebe
// viajantes.
export function MontadorDePacote({
  id,
  selo,
  titulo,
  descricao,
  tipos,
  base,
  pecas,
  chave,
  total,
  acao,
}: MontadorDePacoteProps) {
  const conta = useMontadorDePacote({
    tipos: tipos.opcoes,
    base: base.preco,
    pecas: pecas.itens,
    desconto: chave.desconto,
  })
  const escolhidas = pecas.itens.filter((peca) => conta.ligadas.has(peca.id))

  return (
    <section id={id} className={s.raiz} aria-labelledby={`${id}-titulo`}>
      <header className={s.cabecalho}>
        <p className={s.selo}>{selo}</p>
        <h3 id={`${id}-titulo`} className={s.titulo}>
          {titulo}
        </h3>
        <p className={s.descricao}>{descricao}</p>
      </header>
      <div className={s.corpo}>
        <div className={s.escolhas}>
          <fieldset className={s.grupo}>
            <legend className={s.rotulo}>{tipos.rotulo}</legend>
            <div className={s.tipos}>
              {tipos.opcoes.map((opcao) => {
                const ativo = opcao.id === conta.tipo
                return (
                  <button
                    key={opcao.id}
                    type="button"
                    aria-pressed={ativo}
                    className={s.tipo({ ativo })}
                    onClick={() => conta.escolherTipo(opcao.id)}
                  >
                    {ativo ? <PilulaDeAgua /> : null}
                    <span className={s.tipoTexto}>{opcao.nome}</span>
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div className={s.base}>
            <div>
              <p className={s.baseFixa}>{base.fixa}</p>
              <p className={s.baseNome}>{base.nome}</p>
              <ul className={s.baseItens}>
                {base.itens.map((item) => (
                  <li key={item} className={s.baseItem}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <p className={s.basePreco}>{formatarReais(base.preco)}</p>
          </div>

          <fieldset className={s.grupo}>
            <legend className={s.rotulo}>{pecas.rotulo}</legend>
            <div className={s.pecas}>
              {pecas.itens.map((peca) => {
                const ligada = conta.ligadas.has(peca.id)
                const Marca = ligada ? Check : Plus
                return (
                  <button
                    key={peca.id}
                    type="button"
                    aria-pressed={ligada}
                    className={s.peca({ ligada })}
                    onClick={() => conta.alternarPeca(peca.id)}
                  >
                    <span
                      className={s.pecaMarca({ ligada })}
                      aria-hidden="true"
                    >
                      <Marca className={s.pecaIcone} />
                    </span>
                    <span className={s.pecaTexto}>
                      <span className={s.pecaNome}>{peca.nome}</span>
                      <span className={s.pecaDescricao}>{peca.descricao}</span>
                    </span>
                    <span className={s.pecaPreco}>
                      + {formatarReais(peca.preco)}
                    </span>
                  </button>
                )
              })}
            </div>
          </fieldset>

          {conta.aceitaBorai ? (
            <button
              type="button"
              role="switch"
              aria-checked={conta.noBorai}
              className={s.chave}
              onClick={conta.alternarBorai}
            >
              <span
                className={s.trilho({ ligada: conta.noBorai })}
                aria-hidden="true"
              >
                {conta.noBorai ? <PilulaDeAgua /> : null}
                <span className={s.bolinha} />
              </span>
              <span className={s.chaveTexto}>
                <span className={s.chaveRotulo}>{chave.rotulo}</span>
                <span className={s.chaveApoio}>{chave.apoio}</span>
                {conta.noBorai ? (
                  <span className={s.chaveLigada}>{chave.ligada}</span>
                ) : null}
              </span>
            </button>
          ) : null}
        </div>

        <div className={s.conta}>
          <p className={s.contaRotulo}>{total.rotulo}</p>
          <p className={s.total} aria-live="polite">
            <span className={s.totalValor}>{formatarReais(conta.total)}</span>
            <span className={s.periodo}>{total.periodo}</span>
          </p>
          {conta.noBorai ? (
            <div className={s.linhas}>
              <p className={s.linha}>
                <span>{total.soma}</span>
                <span className={s.riscado}>{formatarReais(conta.soma)}</span>
              </p>
              <p className={s.linha}>
                <span>{total.desconto}</span>
                <span className={s.menos}>− {formatarReais(conta.menos)}</span>
              </p>
            </div>
          ) : null}
          <div className={s.dentro}>
            <p className={s.dentroTitulo}>{total.dentro}</p>
            <ul className={s.dentroItens}>
              <li className={s.dentroItem}>
                <span>{base.nome}</span>
                <span className={s.dentroPreco}>
                  {formatarReais(base.preco)}
                </span>
              </li>
              {escolhidas.map((peca) => (
                <li key={peca.id} className={s.dentroItem}>
                  <span>{peca.nome}</span>
                  <span className={s.dentroPreco}>
                    {formatarReais(peca.preco)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className={s.acao}>
            <BotaoDeAgua rotulo={acao.rotulo} href={acao.href} />
          </div>
        </div>
      </div>
    </section>
  )
}
