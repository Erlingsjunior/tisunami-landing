/** Idiomas em que o site existe. O português é o padrão e mora na raiz. */
export const IDIOMAS = ['pt', 'en', 'es'] as const
export type Idioma = (typeof IDIOMAS)[number]

export const SITE = 'https://www.tisunami.com'

export const idiomas: Record<
  Idioma,
  {
    rotulo: string
    nome: string
    lang: string
    og: string
    caminho: string
    /** Link do seletor. O do português leva ?idioma=pt para não ser redirecionado de volta. */
    atalho: string
  }
> = {
  pt: {
    rotulo: 'PT',
    nome: 'Português',
    lang: 'pt-BR',
    og: 'pt_BR',
    caminho: '/',
    atalho: '/?idioma=pt',
  },
  en: {
    rotulo: 'EN',
    nome: 'English',
    lang: 'en',
    og: 'en_US',
    caminho: '/en',
    atalho: '/en',
  },
  es: {
    rotulo: 'ES',
    nome: 'Español',
    lang: 'es',
    og: 'es_ES',
    caminho: '/es',
    atalho: '/es',
  },
}

/** Lista do seletor de idioma, com o atual marcado. */
export function seletorDeIdioma(atual: Idioma) {
  return IDIOMAS.map((codigo) => ({
    rotulo: idiomas[codigo].rotulo,
    nome: idiomas[codigo].nome,
    lang: idiomas[codigo].lang,
    href: idiomas[codigo].atalho,
    atual: codigo === atual,
  }))
}
