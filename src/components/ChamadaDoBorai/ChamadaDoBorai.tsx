import { CalendarCheck } from 'lucide-react'
import { BotaoDeAgua } from '@/components/BotaoDeAgua/BotaoDeAgua'
import { useLequeDoBorai } from '@/hooks/useLequeDoBorai'
import { useObjetoFlutuante } from '@/hooks/useObjetoFlutuante'
import { chamadaDoBoraiStyles as s } from './ChamadaDoBorai.styles'
import type { ChamadaDoBoraiProps } from './ChamadaDoBorai.types'

// Só JSX: o gancho do Boraí na aba do Dave. O texto explica o caminho
// (viajante acha no Boraí → concierge fala com o assistente → reserva na
// Suíte) e ao lado um leque de celulares com telas reais do Boraí, cada um
// com uma reserva num negócio diferente. O leque gira sozinho e, com o mouse em cima, para e
// deixa a pessoa escolher (useLequeDoBorai); inclina com o mouse
// (useObjetoFlutuante); embaixo, o aviso da Suíte acompanha a frente.
export function ChamadaDoBorai({
  id,
  selo,
  titulo,
  descricao,
  passos,
  botao,
  nota,
  leque,
  telas,
}: ChamadaDoBoraiProps) {
  const l = useLequeDoBorai(telas.length)
  const inclinaRef = useObjetoFlutuante<HTMLDivElement>()
  const frente = telas[l.ativo]

  return (
    <section id={id} className={s.raiz} aria-labelledby={`${id}-titulo`}>
      <span className={s.brilho} aria-hidden="true" />
      <div className={s.miolo}>
        <div className={s.texto}>
          <header className={s.cabecalho}>
            <p className={s.selo}>{selo}</p>
            <h2 id={`${id}-titulo`} className={s.titulo}>
              {titulo}
            </h2>
            <p className={s.descricao}>{descricao}</p>
          </header>
          <ol className={s.passos}>
            {passos.map((p, i) => (
              <li key={p.titulo} className={s.passo}>
                <span className={s.passoNumero}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={s.passoTitulo}>{p.titulo}</span>
                <span className={s.passoTexto}>{p.texto}</span>
              </li>
            ))}
          </ol>
          <div className={s.acoes}>
            <BotaoDeAgua rotulo={botao.rotulo} href={botao.href} />
            <span className={s.nota}>{nota}</span>
          </div>
        </div>

        <figure
          ref={l.raizRef}
          className={s.palco}
          onPointerEnter={(e) => e.pointerType === 'mouse' && l.segurar()}
          onPointerLeave={(e) => e.pointerType === 'mouse' && l.soltar()}
          onFocus={l.segurar}
          onBlur={l.soltar}
          onTouchStart={l.aoComecarToque}
          onTouchEnd={l.aoTerminarToque}
          onKeyDown={l.aoTeclar}
        >
          <div ref={inclinaRef} className={s.inclina}>
            <div className={s.leque}>
              {telas.map((t, i) => {
                const naFrente = i === l.ativo
                return (
                  <div
                    key={t.id}
                    className={s.aparelho}
                    style={l.estilo(i)}
                    data-frente={naFrente}
                    aria-hidden={!naFrente}
                    onClick={naFrente ? undefined : () => l.irPara(i)}
                    onPointerEnter={(e) =>
                      e.pointerType === 'mouse' && !naFrente && l.mirar(i)
                    }
                    onPointerLeave={l.desmirar}
                  >
                    <img
                      className={s.tela}
                      src={t.imagem}
                      alt=""
                      width={375}
                      height={812}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </div>
                )
              })}
            </div>
          </div>

          {/* O aviso da Suíte troca junto com o celular da frente. */}
          <div className={s.suites}>
            {telas.map((t, i) => (
              <p
                key={t.id}
                className={s.suite}
                data-frente={i === l.ativo}
                aria-hidden={i !== l.ativo}
              >
                <CalendarCheck className={s.suiteIcone} aria-hidden="true" />
                <span>
                  <span className={s.suiteFerramenta}>
                    {t.suite.ferramenta}
                  </span>
                  {t.suite.texto}
                </span>
              </p>
            ))}
          </div>

          <fieldset className={s.pontos}>
            <legend className="sr-only">{leque.rotulo}</legend>
            {telas.map((t, i) => (
              <button
                key={t.id}
                type="button"
                className={s.ponto}
                aria-pressed={i === l.ativo}
                aria-label={`${leque.ver} ${t.negocio}`}
                data-ponto
                onClick={() => l.irPara(i)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && l.mirar(i)}
                onPointerLeave={l.desmirar}
              />
            ))}
          </fieldset>

          <figcaption className="sr-only">{frente?.descricao}</figcaption>
        </figure>
      </div>
    </section>
  )
}
