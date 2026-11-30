import { OceanoCanvas } from '@/components/OceanoCanvas/OceanoCanvas'
import { useHero } from '@/hooks/useHero'
import { heroStyles as s } from './Hero.styles'
import type { HeroProps } from './Hero.types'

// Só JSX. A coreografia (entrada e scroll) mora em useHero.
export function Hero({
  selo,
  titulo,
  apoio,
  acao,
  manifesto,
  dicaRolagem,
}: HeroProps) {
  const hero = useHero()

  return (
    <section ref={hero.raizRef} id="topo" className={s.raiz} aria-label={selo}>
      <div className={s.palco}>
        <OceanoCanvas aoCriar={hero.registrarOceano} />
        <div className={s.sombra} data-hero-sombra aria-hidden="true" />

        <div className={s.conteudo} data-hero-conteudo>
          <p className={s.selo} data-hero-apoio>
            {selo}
          </p>
          <h1 className={s.titulo} data-hero-titulo>
            {titulo.map((linha) => (
              <span key={linha.texto} className={s.mascara}>
                <span
                  className={s.linha({ destaque: linha.destaque })}
                  data-hero-linha
                  data-hero-destaque={linha.destaque ? '' : undefined}
                >
                  {linha.texto}{' '}
                </span>
              </span>
            ))}
          </h1>
          <p className={s.apoio} data-hero-apoio>
            {apoio}
          </p>
          <div className={s.acoes} data-hero-apoio>
            <a className={s.acao} href={acao.href} data-hero-acao>
              {acao.rotulo}
              <svg
                className={s.seta}
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8 2v11m0 0 4.5-4.5M8 13 3.5 8.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        <p className={s.manifesto} data-hero-manifesto>
          {manifesto.map((linha) => (
            <span
              key={linha.texto}
              className={s.manifestoLinha({ destaque: linha.destaque })}
            >
              {linha.texto}{' '}
            </span>
          ))}
        </p>

        <div className={s.dica} data-hero-dica aria-hidden="true">
          <span data-hero-dica-texto>{dicaRolagem}</span>
          <span className={s.dicaTraco} />
        </div>
        <div className={s.veu} data-hero-veu aria-hidden="true" />
      </div>
    </section>
  )
}
