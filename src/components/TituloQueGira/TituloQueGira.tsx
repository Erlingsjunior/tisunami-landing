import { type CSSProperties, useEffect } from 'react'
import { useEncaixeDaPalavra } from '@/hooks/useEncaixeDaPalavra'
import { usePalavraQueGira } from '@/hooks/usePalavraQueGira'
import { tituloQueGiraStyles as s } from './TituloQueGira.styles'
import type { TituloQueGiraProps } from './TituloQueGira.types'

// Só JSX: "UM ESPECIALISTA EM [EXCEL] NA SUA EQUIPE". O texto fixo não se
// mexe; a palavra gira (usePalavraQueGira) numa vaga do tamanho certo
// (useEncaixeDaPalavra). Leitores de tela ouvem a frase inteira uma vez.
export function TituloQueGira({
  antes,
  palavras,
  depois,
  nivel = 'h1',
  className,
  aoTrocar,
  intervaloMs,
}: TituloQueGiraProps) {
  const Titulo = nivel
  const atual = usePalavraQueGira(palavras.length, intervaloMs)
  const vagaRef = useEncaixeDaPalavra<HTMLSpanElement>()
  const frase = [antes, palavras.map((p) => p.texto).join(', '), depois]
    .filter(Boolean)
    .join(' ')

  useEffect(() => {
    aoTrocar?.(atual)
  }, [atual, aoTrocar])

  return (
    <Titulo className={className} data-palavras>
      <span className={s.leitor}>{frase}</span>
      <span aria-hidden="true">
        <span className={s.fixo}>{antes}</span>
        <span ref={vagaRef} className={s.vaga}>
          {palavras.map((palavra, i) => (
            <span
              key={palavra.texto}
              data-palavra
              className={`${s.palavra} ${i === atual ? '' : s.oculta}`}
              style={
                palavra.cor
                  ? ({ color: palavra.cor } as CSSProperties)
                  : undefined
              }
            >
              {/* a chave muda a cada troca: a palavra da vez entra de novo */}
              <span
                key={i === atual ? atual : -1}
                className={i === atual ? s.atual : undefined}
              >
                {palavra.texto}
              </span>
            </span>
          ))}
        </span>
        {depois ? <span className={s.fixo}>{depois}</span> : null}
      </span>
    </Titulo>
  )
}
