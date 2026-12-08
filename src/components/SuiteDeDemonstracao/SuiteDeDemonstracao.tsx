import {
  Boxes,
  CalendarDays,
  ClipboardCheck,
  Home,
  MessagesSquare,
  PanelLeftClose,
  PanelLeftOpen,
  RefreshCw,
  RotateCcw,
  UserRound,
  Users,
  Wallet,
} from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import {
  type Atendente,
  useAtendenteDaSuite,
} from '@/hooks/useAtendenteDaSuite'
import { useLayoutDaSuite } from '@/hooks/useLayoutDaSuite'
import { useSuiteDeDemonstracao } from '@/hooks/useSuiteDeDemonstracao'
import { AtendenteDaSuite } from './AtendenteDaSuite'
import { Agenda } from './modulos/Agenda'
import { Caixa } from './modulos/Caixa'
import { Catalogo } from './modulos/Catalogo'
import { Clientes } from './modulos/Clientes'
import { Equipe } from './modulos/Equipe'
import { Inicio } from './modulos/Inicio'
import { Tarefas } from './modulos/Tarefas'
import type { ModuloProps } from './modulos/tipos'
import { suiteStyles as s } from './SuiteDeDemonstracao.styles'
import type {
  ModuloDaSuite,
  SuiteDeDemonstracaoProps,
} from './SuiteDeDemonstracao.types'

const ICONES: Record<ModuloDaSuite, typeof Home> = {
  inicio: Home,
  agenda: CalendarDays,
  tarefas: ClipboardCheck,
  catalogo: Boxes,
  caixa: Wallet,
  clientes: Users,
  equipe: UserRound,
}

const MODULOS: Record<ModuloDaSuite, (p: ModuloProps) => ReactNode> = {
  inicio: Inicio,
  agenda: Agenda,
  tarefas: Tarefas,
  catalogo: Catalogo,
  caixa: Caixa,
  clientes: Clientes,
  equipe: Equipe,
}

// Só JSX: a Suíte BotAí em tela cheia. Começa liberada (em branco) ou com um
// negócio que o Dave montou no perfil. Menu dos módulos, o módulo aberto e o
// atendente do negócio: preso ao lado, flutuando ou fechado.
export function SuiteDeDemonstracao(dados: SuiteDeDemonstracaoProps) {
  const suite = useSuiteDeDemonstracao(dados.escolha)
  const layout = useLayoutDaSuite()
  const atendente = useAtendenteDaSuite(
    suite.negocio,
    suite.pronto,
    suite.mudar,
    () => layout.atendente.aberto,
  )
  // pedir algo ao atendente de dentro de um módulo abre o painel dele
  const comPainel: Atendente = {
    ...atendente,
    enviar: (...args) => {
      layout.atendente.abrir()
      atendente.enviar(...args)
    },
    falarCom: (id) => {
      layout.atendente.abrir()
      atendente.falarCom(id)
    },
    pedir: (texto) => {
      layout.atendente.abrir()
      atendente.pedir(texto)
    },
  }
  const aberto =
    dados.modulos.find((m) => m.id === suite.modulo) ?? dados.modulos[0]
  const Modulo = MODULOS[suite.modulo]
  const { menu } = layout
  const larguras = {
    '--largura-do-menu': `${menu.largura}px`,
    '--largura-do-atendente': `${layout.atendente.largura}px`,
  } as CSSProperties

  return (
    <div className={s.raiz({ arrastando: layout.arrastando })} style={larguras}>
      <nav
        className={s.menu({ soIcones: menu.soIcones })}
        aria-label={dados.titulo}
      >
        <div className={s.marca({ soIcones: menu.soIcones })}>
          <p className={s.marcaSelo}>{dados.selo}</p>
          <p className={s.marcaNome}>{suite.negocio.nome}</p>
        </div>
        {dados.modulos.map((m) => {
          const Icone = ICONES[m.id]
          const ativo = m.id === suite.modulo
          return (
            <button
              key={m.id}
              type="button"
              className={s.modulo({ ativo, soIcones: menu.soIcones })}
              aria-current={ativo ? 'page' : undefined}
              title={menu.soIcones ? m.nome : undefined}
              onClick={() => suite.escolherModulo(m.id)}
            >
              <Icone className={s.moduloIcone} aria-hidden="true" />
              <span className={s.moduloNome({ soIcones: menu.soIcones })}>
                {m.nome}
              </span>
            </button>
          )
        })}
        <div className={s.menuPe({ soIcones: menu.soIcones })}>
          <button
            type="button"
            className={s.menuBotao}
            title={dados.recomecar}
            onClick={() => {
              atendente.recomecar()
              suite.recomecar()
            }}
          >
            <RotateCcw className="size-3.5 shrink-0" aria-hidden="true" />
            <span className={s.moduloNome({ soIcones: menu.soIcones })}>
              {dados.recomecar}
            </span>
          </button>
          <button
            type="button"
            className={s.menuBotao}
            title={
              menu.soIcones ? dados.menu.mostrarNomes : dados.menu.soIcones
            }
            onClick={menu.alternar}
          >
            {menu.soIcones ? (
              <PanelLeftOpen className="size-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <PanelLeftClose
                className="size-3.5 shrink-0"
                aria-hidden="true"
              />
            )}
            <span className={s.moduloNome({ soIcones: menu.soIcones })}>
              {menu.soIcones ? dados.menu.mostrarNomes : dados.menu.soIcones}
            </span>
          </button>
        </div>
        {/* biome-ignore lint/a11y/useSemanticElements: separador que se arrasta, com teclado */}
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label={dados.menu.largura}
          aria-valuenow={menu.largura}
          tabIndex={0}
          className={s.puxador({ lado: 'direita' })}
          onPointerDown={menu.puxar}
          onKeyDown={menu.teclas}
        />
      </nav>

      <section className={s.miolo} aria-label={aberto?.nome}>
        <header className={s.topo}>
          <div>
            <h2 className={s.titulo}>{aberto?.nome}</h2>
            <p className={s.descricao}>{aberto?.descricao}</p>
          </div>
          <div className={s.acoes}>
            <label
              className={`${s.preco} pr-1`}
              title={dados.escolha.dicaDoDave}
            >
              {dados.escolha.rotulo}
              <select
                className="max-w-[14rem] bg-transparent py-1.5 pr-1 text-sm font-semibold text-espuma outline-none [&>option]:bg-abismo"
                value={suite.modeloId}
                onChange={(e) => {
                  atendente.recomecar()
                  suite.escolherModelo(e.target.value)
                }}
              >
                {suite.modelos.map((m) => (
                  <option key={m.id} value={m.id} title={m.descricao}>
                    {m.nome}
                    {m.criada
                      ? ` · ${m.criada.slice(8, 10)}/${m.criada.slice(5, 7)}`
                      : ''}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              className={s.iconeBotao}
              onClick={suite.atualizarModelos}
              aria-label={dados.escolha.atualizar}
              title={dados.escolha.atualizar}
            >
              <RefreshCw className="size-3.5" aria-hidden="true" />
            </button>
            <span className={s.aviso}>{dados.aviso}</span>
            <button
              type="button"
              className={s.botaoVidro}
              aria-pressed={layout.atendente.aberto}
              onClick={layout.atendente.alternar}
            >
              <MessagesSquare className="size-3.5" aria-hidden="true" />
              {layout.atendente.aberto
                ? dados.atendente.fechar
                : dados.atendente.abrir}
            </button>
          </div>
        </header>
        <div key={`${suite.modeloId}${suite.modulo}`} className={s.corpo}>
          {suite.pronto ? (
            <Modulo
              suite={suite}
              t={dados.textos}
              atendente={comPainel}
              irPara={suite.escolherModulo}
            />
          ) : null}
        </div>
      </section>

      <AtendenteDaSuite
        textos={dados.atendente}
        negocio={suite.negocio}
        layout={layout.atendente}
        atendente={atendente}
        aoIrPara={suite.escolherModulo}
      />
    </div>
  )
}
