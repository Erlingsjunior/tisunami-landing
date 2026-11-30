import { CartaoDeVisita } from '@/components/CartaoDeVisita/CartaoDeVisita'
import { useCartao } from '@/hooks/useCartao'
import { cartaoTemplateStyles as s } from './CartaoTemplate.styles'
import type { CartaoTemplateProps } from './CartaoTemplate.types'

// Recebe os dados, monta a página e exporta para a rota. Só JSX.
export function CartaoTemplate(dados: CartaoTemplateProps) {
  const tela = useCartao(dados)

  return (
    <div className={s.pagina}>
      <div className={s.fundo} aria-hidden="true" />
      <div className={s.luz} aria-hidden="true" />
      <div className={s.corrente} aria-hidden="true">
        <span className={s.fio({ camada: 'fundo' })} />
        <span className={s.fio({ camada: 'frente' })} />
      </div>

      <header className={s.topo}>
        <a
          className={s.marca}
          href={tela.marca.href}
          aria-label={tela.marca.rotulo}
        >
          <span className={s.sigla}>{tela.marca.sigla}</span>
          {tela.marca.nome}
        </a>
        <a className={s.atalho} href={tela.atalho.href}>
          {tela.atalho.rotulo}
        </a>
      </header>

      <main className={s.conteudo}>
        <h1 className={s.titulo}>{tela.titulo}</h1>
        <CartaoDeVisita {...tela.cartao} />
      </main>
    </div>
  )
}
