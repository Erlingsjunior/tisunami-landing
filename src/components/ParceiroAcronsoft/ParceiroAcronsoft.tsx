import { BotaoDeAgua } from '@/components/BotaoDeAgua/BotaoDeAgua'
import { FalarComPessoa } from '@/components/FalarComPessoa/FalarComPessoa'
import { ICONES } from '@/lib/icones'
import { parceiroAcronsoftStyles as s } from './ParceiroAcronsoft.styles'
import type { ParceiroAcronsoftProps } from './ParceiroAcronsoft.types'

/** Os nomes das duas marcas ganham a cor de cada uma, em qualquer idioma. */
// (a pontuação colada vai junto, para a vírgula não cair na linha de baixo)
const MARCAS = /((?:Acronsoft|T\.I\.Sunami)[,.;:]?)/

/** O gesto do ícone no hover (o capelo inclina, a lâmpada acende...). */
const GESTOS = ['treinamento', 'consultoria', 'suporte', 'software'] as const
const gesto = (icone: string) => GESTOS.find((g) => g === icone) ?? 'software'

// Só JSX: quem está por trás do Especialista e o que a Acronsoft oferece.
export function ParceiroAcronsoft({
  id,
  selo,
  titulo,
  descricao,
  ofertas,
  acao,
  apoio,
  pessoa,
  assinatura,
}: ParceiroAcronsoftProps) {
  return (
    <section id={id} className={s.raiz} aria-label={selo}>
      <div className={s.painel}>
        <div className={s.aurora} aria-hidden="true" data-paralaxe="0.15">
          <span className={s.manchaAzul} />
          <span className={s.manchaLaranja} />
          <span className={s.manchaAgua} />
        </div>
        <header className={s.cabecalho}>
          <p className={s.selo}>{selo}</p>
          <h2 className={s.titulo}>
            {titulo.split(MARCAS).map((parte, i) =>
              parte.startsWith('Acronsoft') ? (
                // biome-ignore lint/suspicious/noArrayIndexKey: pedaços de um título fixo
                <span key={i} className={s.marcaAcronsoft}>
                  {parte}
                </span>
              ) : parte.startsWith('T.I.Sunami') ? (
                // biome-ignore lint/suspicious/noArrayIndexKey: pedaços de um título fixo
                <span key={i} className={s.marcaTisunami}>
                  {parte}
                </span>
              ) : (
                parte
              ),
            )}
          </h2>
          <p className={s.descricao}>{descricao}</p>
        </header>
        <ul className={s.ofertas}>
          {ofertas.map((oferta) => {
            const Icone = ICONES[oferta.icone]
            return (
              <li key={oferta.titulo} className={s.oferta}>
                <span className={s.linha} aria-hidden="true" />
                <span className={s.iconeCaixa} aria-hidden="true">
                  <Icone className={s.icone({ jeito: gesto(oferta.icone) })} />
                </span>
                <h3 className={s.ofertaTitulo}>{oferta.titulo}</h3>
                <p className={s.ofertaDescricao}>{oferta.descricao}</p>
              </li>
            )
          })}
        </ul>
        <div className={s.rodape}>
          <div className={s.chamada}>
            <BotaoDeAgua {...acao} />
            {apoio ? <p className={s.apoio}>{apoio}</p> : null}
            {pessoa ? <FalarComPessoa {...pessoa} /> : null}
          </div>
          <p className={s.assinatura}>{assinatura}</p>
        </div>
      </div>
    </section>
  )
}
