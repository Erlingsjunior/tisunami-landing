import { IDIOMAS, type Idioma } from '@/content/idiomas'

/** Descobre o idioma pelo caminho da página: /en e /es; o resto é português. */
export function idiomaDoCaminho(caminho: string): Idioma {
  const primeiro = caminho.split('/')[1]
  return (
    IDIOMAS.find((codigo) => codigo !== 'pt' && codigo === primeiro) ?? 'pt'
  )
}
