import { useRouterState } from '@tanstack/react-router'
import { idiomas } from '@/content/idiomas'
import { idiomaDoCaminho } from '@/utils/idioma'

/** Idioma da página aberta, para o atributo lang do documento. */
export function useIdiomaDaPagina() {
  const caminho = useRouterState({
    select: (estado) => estado.location.pathname,
  })
  return idiomas[idiomaDoCaminho(caminho)].lang
}
