import {
  caminhoNoIdioma,
  IDIOMAS,
  type Idioma,
  idiomas,
  SITE,
} from '@/content/idiomas'

const IMAGEM = `${SITE}/marca/previa-tisunami.png`

/**
 * Cabeça de uma versão da home: título, descrição, endereço canônico, as
 * versões nos outros idiomas (hreflang) e a prévia de link (Open Graph).
 */
export function cabecaDaHome(
  idioma: Idioma,
  seo: { titulo: string; descricao: string },
  perguntas: { pergunta: string; resposta: string }[],
) {
  const endereco = `${SITE}${idiomas[idioma].caminho}`
  return {
    meta: [
      { title: seo.titulo },
      { name: 'description', content: seo.descricao },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'T.I.Sunami' },
      { property: 'og:title', content: seo.titulo },
      { property: 'og:description', content: seo.descricao },
      { property: 'og:url', content: endereco },
      { property: 'og:locale', content: idiomas[idioma].og },
      { property: 'og:image', content: IMAGEM },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: seo.titulo },
      { name: 'twitter:description', content: seo.descricao },
      { name: 'twitter:image', content: IMAGEM },
      // As perguntas frequentes também em dados estruturados (schema.org).
      {
        'script:ld+json': {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          inLanguage: idiomas[idioma].lang,
          mainEntity: perguntas.map((item) => ({
            '@type': 'Question',
            name: item.pergunta,
            acceptedAnswer: { '@type': 'Answer', text: item.resposta },
          })),
        },
      },
    ],
    links: [
      { rel: 'canonical', href: endereco },
      ...IDIOMAS.map((codigo) => ({
        rel: 'alternate',
        hrefLang: idiomas[codigo].lang,
        href: `${SITE}${idiomas[codigo].caminho}`,
      })),
      { rel: 'alternate', hrefLang: 'x-default', href: `${SITE}/` },
    ],
  }
}

/**
 * Cabeça de uma página que existe nos três idiomas (ex.: 'botai'): título,
 * descrição, endereço canônico, as outras versões (hreflang) e a prévia de link.
 */
export function cabecaDaPagina(
  idioma: Idioma,
  pagina: string,
  seo: { titulo: string; descricao: string },
) {
  const endereco = `${SITE}${caminhoNoIdioma(idioma, pagina)}`
  return {
    meta: [
      { title: seo.titulo },
      { name: 'description', content: seo.descricao },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'T.I.Sunami' },
      { property: 'og:title', content: seo.titulo },
      { property: 'og:description', content: seo.descricao },
      { property: 'og:url', content: endereco },
      { property: 'og:locale', content: idiomas[idioma].og },
    ],
    links: [
      { rel: 'canonical', href: endereco },
      ...IDIOMAS.map((codigo) => ({
        rel: 'alternate',
        hrefLang: idiomas[codigo].lang,
        href: `${SITE}${caminhoNoIdioma(codigo, pagina)}`,
      })),
      {
        rel: 'alternate',
        hrefLang: 'x-default',
        href: `${SITE}${caminhoNoIdioma('pt', pagina)}`,
      },
    ],
  }
}

/** Quem é a empresa, em dados estruturados (schema.org), para buscadores e IAs. */
export const dadosDaEmpresa = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE}/#empresa`,
  name: 'T.I.Sunami',
  alternateName: ['TISunami', 'TI Sunami'],
  url: `${SITE}/`,
  logo: `${SITE}/icone-512.png`,
  image: IMAGEM,
  description:
    'Consultoria de T.I. IA first: software web e mobile, chatbots, games no navegador, transformação digital e design system, com um time pequeno e extremamente veloz.',
  slogan: 'Um fluxo que não pode ser parado.',
  areaServed: 'BR',
  availableLanguage: ['pt-BR', 'en', 'es'],
  founder: {
    '@type': 'Person',
    name: 'Erling Sriubas',
    jobTitle: 'Diretor e CEO',
    url: `${SITE}/cartao`,
  },
  knowsAbout: [
    'Inteligência artificial aplicada',
    'Design system',
    'Desenvolvimento de software web',
    'Desenvolvimento de aplicativos mobile',
    'Chatbots',
    'Transformação digital',
    'Jogos no navegador com Three.js',
  ],
  makesOffer: [
    'Software web',
    'Software mobile',
    'Games',
    'Chatbots',
    'Transformação digital',
    'Design system',
  ].map((servico) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: servico },
  })),
}
