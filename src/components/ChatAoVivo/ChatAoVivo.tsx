import { BotaoDeAgua } from '@/components/BotaoDeAgua/BotaoDeAgua'
import { PainelDeConfianca } from '@/components/PainelDeConfianca/PainelDeConfianca'
import { chatAoVivoStyles as s } from './ChatAoVivo.styles'
import type { ChatAoVivoProps } from './ChatAoVivo.types'

// Só JSX: texto de apresentação e o painel de confiança (o que esperar do
// teste) ao lado de uma janela de chat do motor do BotAí.
export function ChatAoVivo({
  id,
  selo,
  titulo,
  descricao,
  pontos,
  chat,
  aviso,
  acao,
  endereco,
}: ChatAoVivoProps) {
  return (
    <section id={id} className={s.raiz} aria-label={selo}>
      <div className={s.luz} aria-hidden="true" />
      <div className={s.miolo}>
        <div className={s.texto}>
          <p className={s.selo}>{selo}</p>
          <h2 className={s.titulo}>{titulo}</h2>
          <p className={s.descricao}>{descricao}</p>
          <PainelDeConfianca frases={pontos} />
          <BotaoDeAgua {...acao} variante="vidro" />
        </div>
        <div className={s.janela}>
          <div className={s.moldura}>
            <iframe
              className={s.frame}
              src={endereco}
              title={chat.titulo}
              loading="lazy"
              allow="clipboard-write"
            />
          </div>
          <p className={s.aviso}>{aviso}</p>
        </div>
      </div>
    </section>
  )
}
