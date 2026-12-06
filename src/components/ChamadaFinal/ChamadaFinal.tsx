import { Check } from 'lucide-react'
import type { CSSProperties } from 'react'
import { BotaoDeAgua } from '@/components/BotaoDeAgua/BotaoDeAgua'
import { useEncaixeDaPalavra } from '@/hooks/useEncaixeDaPalavra'
import { useEntraAoVer } from '@/hooks/useEntraAoVer'
import { usePalavraQueGira } from '@/hooks/usePalavraQueGira'
import { chamadaFinalStyles as s } from './ChamadaFinal.styles'
import type { ChamadaFinalProps } from './ChamadaFinal.types'

const palavrasDe = (texto?: string) => (texto ? texto.split(/\s+/) : [])
/** A frase do fecho fica mais tempo à vista: troca com calma. */
const TEMPO_DA_FRASE = 2800
const ordem = (i: number) => ({ '--i': i }) as CSSProperties

// Só JSX: o fecho da aba, centrado. O título surge palavra por palavra
// (useEntraAoVer + CSS) e a palavra-chave gira (usePalavraQueGira).
export function ChamadaFinal({
  id,
  selo,
  titulo,
  apoio,
  acao,
  chips,
  provas,
  fotos,
}: ChamadaFinalProps) {
  const raizRef = useEntraAoVer<HTMLElement>()
  const atual = usePalavraQueGira(titulo.palavras.length, TEMPO_DA_FRASE)
  // A frase que gira mora numa linha só dela, do tamanho da mais longa: o
  // resto do título nunca se mexe. Frase longa encolhe para caber.
  const vagaRef = useEncaixeDaPalavra<HTMLSpanElement>(1)
  const antes = palavrasDe(titulo.antes)
  const depois = palavrasDe(titulo.depois)
  const frase = [titulo.antes, titulo.palavras.join(', '), titulo.depois]
    .filter(Boolean)
    .join(' ')

  return (
    <section ref={raizRef} id={id} className={s.raiz} aria-label={selo}>
      <div className={s.fundo} aria-hidden="true" data-paralaxe="0.5" />
      {fotos?.length ? (
        <>
          <div className={s.fotos} aria-hidden="true" data-paralaxe="-0.06">
            {fotos.map((foto, i) => (
              <img
                key={foto.src}
                className={s.foto}
                src={foto.src}
                alt=""
                loading="lazy"
                data-atual={i === atual % fotos.length}
              />
            ))}
          </div>
          <div className={s.vidro} aria-hidden="true" />
        </>
      ) : null}
      <div className={s.aurora} aria-hidden="true" data-paralaxe="0.1">
        <span className={s.mancha} />
        <span className={s.mancha2} />
      </div>
      <div className={s.luz} aria-hidden="true" data-paralaxe="0.25" />
      <div className={s.corrente} aria-hidden="true" data-paralaxe="0.3" />
      <div className={s.miolo}>
        <p className={s.selo}>{selo}</p>
        <h2 className={s.titulo} data-palavras>
          <span className={s.leitor}>{frase}</span>
          <span aria-hidden="true">
            {antes.map((palavra, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: palavras de um texto fixo (podem repetir)
              <span key={`a${palavra}${i}`}>
                <span className={s.mascara}>
                  <span className={s.palavra} style={ordem(i)}>
                    {palavra}
                  </span>
                </span>{' '}
              </span>
            ))}
            <span
              className={`${s.palavra} ${s.linhaDaVaga}`}
              style={ordem(antes.length)}
            >
              <span ref={vagaRef} className={s.gira}>
                {titulo.palavras.map((palavra, i) => (
                  <span
                    key={palavra}
                    data-palavra
                    className={`${s.giraVaga} ${i === atual ? '' : s.giraOculta}`}
                  >
                    {/* a chave muda a cada troca: a frase da vez entra de novo */}
                    <span
                      key={i === atual ? atual : -1}
                      className={i === atual ? s.giraPalavra : undefined}
                    >
                      {palavra}
                    </span>
                  </span>
                ))}
              </span>
            </span>
            {depois.map((palavra, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: palavras de um texto fixo (podem repetir)
              <span key={`d${palavra}${i}`}>
                {' '}
                <span className={s.mascara}>
                  <span
                    className={s.palavra}
                    style={ordem(antes.length + 1 + i)}
                  >
                    {palavra}
                  </span>
                </span>
              </span>
            ))}
          </span>
        </h2>
        <p className={s.apoio}>{apoio}</p>
        <div className={s.acao}>
          <span className={s.pulso} aria-hidden="true" />
          <span className={s.pulsoAtrasado} aria-hidden="true" />
          <BotaoDeAgua {...acao} tamanho="grande" />
        </div>
        <ul className={s.provas}>
          {provas.map((prova, i) => (
            <li key={prova} className={s.prova}>
              <span
                className={s.provaBoia}
                style={{ animationDelay: `${i * -1.6}s` }}
              >
                <Check
                  className={s.provaIcone}
                  strokeWidth={3}
                  aria-hidden="true"
                />
                {prova}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className={s.letreiro} aria-hidden="true">
        <div className={s.trilho}>
          <ul className={s.grupo}>
            {chips.map((chip) => (
              <li key={chip} className={s.chip}>
                {chip}
              </li>
            ))}
          </ul>
          <ul className={s.copia}>
            {chips.map((chip) => (
              <li key={chip} className={s.chip}>
                {chip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
