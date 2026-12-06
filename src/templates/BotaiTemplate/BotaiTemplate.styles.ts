export const botaiTemplateStyles = {
  // Sem fundo próprio: o fundo vivo (fixo, atrás de tudo) aparece entre as seções.
  pagina: 'relative isolate min-h-dvh overflow-x-clip text-espuma',
  // As abas ficam por cima do topo de cada painel.
  miolo: 'relative',
  // Fixas logo abaixo do cabeçalho, centralizadas: dá para trocar de aba de
  // qualquer ponto da página. Atrás delas, uma barra de vidro escuro (emenda
  // com o degradê do cabeçalho): a pílula nunca fica por cima de texto.
  abas: "pointer-events-none fixed inset-x-0 top-24 z-50 px-5 pb-3 before:absolute before:inset-x-0 before:-top-8 before:bottom-[-1.25rem] before:-z-10 before:bg-[linear-gradient(180deg,rgb(2_8_18/0.9)_0%,rgb(2_8_18/0.82)_70%,transparent_100%)] before:backdrop-blur-md before:[mask-image:linear-gradient(180deg,#000_75%,transparent)] before:content-[''] sm:top-28 sm:px-10",
  abasMiolo: 'mx-auto flex w-full max-w-[90rem] justify-center',
  // As seções deixam o fundo vivo aparecer; os cartões continuam com corpo.
  painel: 'outline-none [&>section]:bg-transparent',
  // A faixa fica num invólucro para manter a cor dela (não é seção do painel).
  faixa: 'relative -rotate-1 scale-[1.02] py-6',
}
