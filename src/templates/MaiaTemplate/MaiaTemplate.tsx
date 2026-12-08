import { Coffee } from 'lucide-react'
import { useChatAoVivo } from '@/hooks/useChatAoVivo'
import { maiaTemplateStyles as s } from './MaiaTemplate.styles'
import type { MaiaTemplateProps } from './MaiaTemplate.types'

// Área do time: a janela da Maia em tela grande, pedindo e-mail e senha
// (contas criadas pelo dono no motor). Sem o limite do teste aberto.
export function MaiaTemplate(dados: MaiaTemplateProps) {
  const { endereco, situacao } = useChatAoVivo(dados.bot, dados.tema, {
    acesso: 'time',
  })

  return (
    <main className={s.raiz}>
      <div className={s.luz} aria-hidden="true" />
      <div className={s.miolo}>
        <div className={s.topo}>
          <div className="flex flex-col gap-2">
            <p className={s.selo}>{dados.selo}</p>
            <h1 className={s.titulo}>{dados.titulo}</h1>
          </div>
          <a className={s.marca} href={dados.marca.href} aria-label={dados.marca.rotulo}>
            {dados.marca.nome}
          </a>
        </div>
        <p className={s.descricao}>{dados.descricao}</p>
        <div className={s.moldura}>
          {situacao === 'pronto' ? (
            <iframe
              className={s.frame}
              src={endereco}
              title={dados.chat.titulo}
              allow="clipboard-write"
            />
          ) : situacao === 'dormindo' ? (
            <output className={s.dormindo}>
              <Coffee className={s.dormindoIcone} aria-hidden="true" />
              <p className={s.dormindoTitulo}>{dados.chat.dormindo.titulo}</p>
              <p className={s.dormindoTexto}>{dados.chat.dormindo.texto}</p>
            </output>
          ) : (
            <output className={s.abrindo}>{dados.chat.abrindo}</output>
          )}
        </div>
        <p className={s.aviso}>{dados.aviso}</p>
      </div>
    </main>
  )
}
