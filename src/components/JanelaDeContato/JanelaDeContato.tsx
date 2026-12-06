import { Headset, X } from 'lucide-react'
import { BotaoDeAgua } from '@/components/BotaoDeAgua/BotaoDeAgua'
import { FormularioDeContato } from '@/components/FormularioDeContato/FormularioDeContato'
import { useJanelaDeContato } from '@/hooks/useJanelaDeContato'
import { janelaDeContatoStyles as s } from './JanelaDeContato.styles'
import type { JanelaDeContatoProps } from './JanelaDeContato.types'

// Só JSX: a janela "Falar com uma pessoa". O mesmo formulário de contato da
// home, com a origem (aba) junto; abrir, fechar, foco, rolagem e teclado do
// celular moram em useJanelaDeContato.
export function JanelaDeContato({
  selo,
  titulo,
  descricao,
  fechar,
  formulario,
  ou,
  outraOpcao = {},
  aberta,
  aoFechar,
  origem,
}: JanelaDeContatoProps) {
  const janela = useJanelaDeContato(aberta, aoFechar)
  const outra = outraOpcao[origem]
  const tituloId = `${formulario.id}-titulo`

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: no teclado, o Esc fecha (evento cancel do dialog).
    <dialog
      ref={janela.ref}
      className={s.janela}
      aria-labelledby={tituloId}
      onCancel={janela.aoCancelar}
      onClose={janela.aoFecharSozinha}
      onClick={janela.aoClicarFora}
      data-lenis-prevent
    >
      <div className={s.miolo}>
        <span className={s.alca} aria-hidden="true" />
        <div className={s.topo}>
          <header className={s.cabecalho}>
            <p className={s.selo}>{selo}</p>
            <h2 id={tituloId} className={s.titulo}>
              {titulo}
            </h2>
            <p className={s.descricao}>{descricao}</p>
          </header>
          <button
            type="button"
            className={s.fechar}
            onClick={aoFechar}
            aria-label={fechar}
          >
            <X className={s.fecharIcone} aria-hidden="true" />
          </button>
        </div>

        {janela.montado ? (
          <FormularioDeContato
            key={janela.rodada}
            {...formulario}
            origem={origem}
            compacto
            aoEnviado={janela.aoEnviado}
          />
        ) : null}

        {outra ? (
          <>
            <p className={s.ou}>{ou}</p>
            <div className={s.outra}>
              <p className={s.outraTexto}>
                <Headset className={s.outraIcone} aria-hidden="true" />
                {outra.texto}
              </p>
              <BotaoDeAgua rotulo={outra.rotulo} href={outra.href} />
            </div>
          </>
        ) : null}
      </div>
    </dialog>
  )
}
