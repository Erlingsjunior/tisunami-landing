import { Coffee } from 'lucide-react'
import { BotaoDeAgua } from '@/components/BotaoDeAgua/BotaoDeAgua'
import { PainelDeConfianca } from '@/components/PainelDeConfianca/PainelDeConfianca'
import { chatAoVivoStyles as s } from './ChatAoVivo.styles'
import type { ChatAoVivoProps } from './ChatAoVivo.types'

// Só JSX: texto de apresentação e o painel de confiança (o que esperar do
// teste) ao lado de uma janela de chat do motor do BotAí. A janela só aparece
// quando o motor responde (useChatAoVivo); senão, uma frase gentil e o botão.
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
  situacao,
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
            {situacao === 'pronto' ? (
              <iframe
                className={s.frame}
                src={endereco}
                title={chat.titulo}
                loading="lazy"
                allow="clipboard-write"
              />
            ) : situacao === 'dormindo' ? (
              <output className={s.dormindo}>
                <Coffee className={s.dormindoIcone} aria-hidden="true" />
                <p className={s.dormindoTitulo}>{chat.dormindo.titulo}</p>
                <p className={s.dormindoTexto}>{chat.dormindo.texto}</p>
                <BotaoDeAgua {...acao} />
              </output>
            ) : (
              <output className={s.abrindo}>{chat.abrindo}</output>
            )}
          </div>
          <p className={s.aviso}>{aviso}</p>
        </div>
      </div>
    </section>
  )
}
