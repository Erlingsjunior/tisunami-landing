import { geradorDeCartaoStyles as s } from './GeradorDeCartao.styles'
import type { GeradorDeCartaoProps } from './GeradorDeCartao.types'

// Só JSX: as caixas do código. Quem anda de caixa em caixa, aceita o código
// colado e busca o cartão é o hook da tela.
export function GeradorDeCartao({
  fase,
  carregando,
  selo,
  titulo,
  descricao,
  campo,
  caixa,
  buscando,
  erro,
  voltar,
  diretor,
  letras,
  codigoErrado,
  ocupado,
  temCartao,
  registrarCaixa,
  aoDigitar,
  aoTeclar,
  aoColar,
  aoVoltar,
}: GeradorDeCartaoProps) {
  return (
    <section className={s.raiz} aria-live="polite" aria-busy={ocupado}>
      {fase === 'carregando' ? (
        <p className={s.carregando}>{carregando}</p>
      ) : (
        <>
          <p className={s.selo}>{selo}</p>
          <h2 className={s.titulo}>{titulo}</h2>
          <p className={s.descricao}>{descricao}</p>

          <fieldset className={s.caixas} aria-label={campo}>
            {letras.map((letra, posicao) => (
              <input
                // biome-ignore lint/suspicious/noArrayIndexKey: as caixas são posições fixas do código
                key={posicao}
                ref={registrarCaixa(posicao)}
                className={s.caixa}
                value={letra}
                onChange={aoDigitar(posicao)}
                onKeyDown={aoTeclar(posicao)}
                onPaste={aoColar}
                type="text"
                inputMode="text"
                autoCapitalize="characters"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                maxLength={1}
                disabled={ocupado}
                aria-label={`${caixa} ${posicao + 1}/${letras.length}`}
                aria-invalid={codigoErrado}
              />
            ))}
          </fieldset>

          {codigoErrado ? (
            <p className={s.erro}>{erro}</p>
          ) : (
            <p className={s.aviso}>{ocupado ? buscando : ''}</p>
          )}

          {temCartao ? (
            <button type="button" className={s.voltar} onClick={aoVoltar}>
              {voltar}
            </button>
          ) : null}

          <p className={s.diretor}>
            {diretor.pergunta}{' '}
            <a className={s.diretorLink} href={diretor.href}>
              {diretor.rotulo}
            </a>
          </p>
        </>
      )}
    </section>
  )
}
