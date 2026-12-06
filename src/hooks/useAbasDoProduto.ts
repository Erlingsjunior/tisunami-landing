import {
  type KeyboardEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { rolarPara } from '@/lib/rolagem'

/** Aba pedida no endereço (?aba=...), se ela existir. */
function abaDoEndereco(ids: readonly string[]) {
  const pedida = new URLSearchParams(window.location.search).get('aba')
  return pedida && ids.includes(pedida) ? pedida : null
}

/** Aba cujo painel contém a âncora (ex.: #criar fica no painel do Dave). */
function abaDaAncora(ancora: string) {
  const painel = document
    .getElementById(decodeURIComponent(ancora))
    ?.closest<HTMLElement>('[role="tabpanel"]')
  return painel?.dataset.aba ?? null
}

/**
 * Pensa as abas da página de um produto: qual está aberta, o endereço
 * (?aba=especialista abre direto na aba; #criar abre a aba onde a âncora mora)
 * e o teclado (setas, Home e End trocam de aba, como pede o padrão de abas).
 */
export function useAbasDoProduto(abas: readonly { id: string }[]) {
  // lista estável: só muda se os ids mudarem
  const chave = abas.map((aba) => aba.id).join(' ')
  const ids = useMemo(() => chave.split(' '), [chave])
  const [ativa, setAtiva] = useState(ids[0])
  const ativaAgora = useRef(ativa)
  ativaAgora.current = ativa
  // âncora que estava num painel fechado: rola até ela quando o painel abrir
  const ancoraPendente = useRef<string | null>(null)
  // aberta pelo endereço (?aba=...): a página começa no topo da aba, e não na
  // altura em que estava antes (o roteador devolve a rolagem antiga).
  const topoPendente = useRef<string | null>(null)

  const escolher = useCallback((id: string) => {
    setAtiva(id)
    // Guarda a escolha no endereço (sem nova entrada no histórico), para poder compartilhar.
    const url = new URL(window.location.href)
    url.searchParams.set('aba', id)
    url.hash = ''
    window.history.replaceState(window.history.state, '', url)
  }, [])

  useEffect(() => {
    const ancora = window.location.hash.slice(1)
    const daAncora = ancora ? abaDaAncora(ancora) : null
    if (daAncora) ancoraPendente.current = ancora
    const inicial = daAncora ?? abaDoEndereco(ids)
    if (inicial) setAtiva(inicial)
    if (inicial && !daAncora) topoPendente.current = inicial

    // Link para uma âncora de outro painel (ex.: "Criar meu assistente" → #criar
    // com a aba do Especialista aberta): abre o painel certo e depois rola.
    const aoClicar = (evento: MouseEvent) => {
      const link = (evento.target as Element | null)?.closest?.('a[href^="#"]')
      const alvo = link?.getAttribute('href')?.slice(1)
      const aba = alvo ? abaDaAncora(alvo) : null
      if (!alvo || !aba || aba === ativaAgora.current) return
      evento.preventDefault()
      ancoraPendente.current = alvo
      escolher(aba)
    }
    document.addEventListener('click', aoClicar, true)
    return () => document.removeEventListener('click', aoClicar, true)
  }, [ids, escolher])

  useEffect(() => {
    if (topoPendente.current !== ativa) return
    topoPendente.current = null
    // Sobe já e de novo um instante depois: o navegador e o roteador podem
    // devolver a rolagem antiga logo após a página abrir.
    const subir = () => rolarPara(document.body, { naHora: true })
    const esperas = [0, 300].map((ms) => window.setTimeout(subir, ms))
    return () => {
      for (const espera of esperas) clearTimeout(espera)
    }
  }, [ativa])

  useEffect(() => {
    const alvo = ancoraPendente.current
    if (!alvo || abaDaAncora(alvo) !== ativa) return
    ancoraPendente.current = null
    // espera o painel aparecer (e o scroll suave medir a página nova) antes de rolar
    const quadro = requestAnimationFrame(() => {
      const elemento = document.getElementById(alvo)
      if (elemento) rolarPara(elemento)
    })
    return () => cancelAnimationFrame(quadro)
  }, [ativa])

  const teclar = useCallback(
    (evento: KeyboardEvent<HTMLDivElement>) => {
      const atual = ids.indexOf(ativa)
      const proxima = {
        ArrowRight: (atual + 1) % ids.length,
        ArrowLeft: (atual - 1 + ids.length) % ids.length,
        Home: 0,
        End: ids.length - 1,
      }[evento.key]
      if (proxima === undefined) return
      evento.preventDefault()
      escolher(ids[proxima])
      document.getElementById(`aba-${ids[proxima]}`)?.focus()
    },
    [ids, ativa, escolher],
  )

  return { ativa, escolher, teclar }
}
