import { type KeyboardEvent, useCallback, useState } from 'react'

/**
 * Pensa as abas das famílias de pacotes (BotAí e Boraí): qual está aberta e o
 * teclado (setas, Home e End, como pede o padrão de abas). Diferente das abas
 * do topo da página, não mexe no endereço.
 */
export function useFamiliasDePacotes(ids: readonly string[]) {
  const [ativa, setAtiva] = useState(ids[0] ?? '')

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
      setAtiva(ids[proxima])
      document.getElementById(`aba-${ids[proxima]}`)?.focus()
    },
    [ids, ativa],
  )

  return { ativa, escolher: setAtiva, teclar }
}
