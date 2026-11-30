import { useRouterState } from '@tanstack/react-router'
import { useEffect } from 'react'
import { rolarPara } from '@/lib/rolagem'

const UM_ANO = 60 * 60 * 24 * 365
// As cenas presas ao scroll mudam a altura da página ao montar: o destino de
// quem chega com âncora é conferido de novo depois que tudo assentou.
const TEMPO_PARA_ASSENTAR = 400

const elementoDaAncora = (ancora: string) =>
  document.getElementById(decodeURIComponent(ancora.replace(/^#/, '')))

/**
 * Endereço sempre limpo na barra do navegador: os links internos (#contato,
 * #topo...) rolam a página sem escrever a âncora, e quem chega com âncora ou
 * com ?idioma= vê o endereço limpo assim que a página abre.
 */
export function useEnderecoLimpo() {
  const endereco = useRouterState({ select: (estado) => estado.location.href })

  // Chegada, ou troca de página, com âncora ou com ?idioma=.
  // biome-ignore lint/correctness/useExhaustiveDependencies: o endereço é só o gatilho; quem é lido é o do navegador
  useEffect(() => {
    const parametros = new URLSearchParams(window.location.search)
    const idioma = parametros.get('idioma')
    const ancora = window.location.hash
    if (!idioma && !ancora) return

    if (idioma) {
      // A escolha de idioma fica guardada: a Vercel lê este cookie e não
      // manda a pessoa de volta para o idioma do navegador.
      // biome-ignore lint/suspicious/noDocumentCookie: a Cookie Store API ainda não existe em todos os navegadores
      document.cookie = `idioma=${encodeURIComponent(idioma)}; path=/; max-age=${UM_ANO}; samesite=lax`
      parametros.delete('idioma')
    }
    const busca = parametros.toString()
    window.history.replaceState(
      window.history.state,
      '',
      `${window.location.pathname}${busca ? `?${busca}` : ''}`,
    )

    const alvo = ancora ? elementoDaAncora(ancora) : null
    if (alvo) {
      window.setTimeout(
        () => rolarPara(alvo, { naHora: true }),
        TEMPO_PARA_ASSENTAR,
      )
    }
  }, [endereco])

  // Links internos: rolam até a seção sem escrever a âncora no endereço.
  useEffect(() => {
    const aoClicar = (evento: MouseEvent) => {
      if (
        evento.defaultPrevented ||
        evento.button !== 0 ||
        evento.metaKey ||
        evento.ctrlKey ||
        evento.shiftKey ||
        evento.altKey
      )
        return
      const link = (evento.target as Element | null)?.closest?.('a[href^="#"]')
      const alvo = link
        ? elementoDaAncora(link.getAttribute('href') ?? '')
        : null
      if (!alvo) return
      evento.preventDefault()
      rolarPara(alvo)
      // O foco acompanha, como numa âncora comum: o teclado segue dali.
      if (!alvo.hasAttribute('tabindex')) alvo.setAttribute('tabindex', '-1')
      alvo.focus({ preventScroll: true })
    }
    document.addEventListener('click', aoClicar)
    return () => document.removeEventListener('click', aoClicar)
  }, [])
}
