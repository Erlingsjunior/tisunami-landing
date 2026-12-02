export const produtoPerguntasStyles = {
  raiz: 'relative bg-abismo px-5 py-24 sm:px-10 sm:py-32',
  miolo: 'mx-auto grid w-full max-w-[90rem] gap-12 lg:grid-cols-12',
  cabecalho: 'flex flex-col gap-4 lg:col-span-4',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2rem,5vw,3.75rem)] font-black uppercase leading-[0.92] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance',
  lista: 'flex flex-col lg:col-span-8',
  item: 'group border-t border-espuma/10 last:border-b',
  pergunta:
    "flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold text-espuma marker:hidden after:text-2xl after:font-light after:text-onda after:transition-transform after:duration-300 after:content-['+'] group-open:after:rotate-45 sm:text-xl [&::-webkit-details-marker]:hidden",
  resposta: 'pb-6 text-base leading-relaxed text-neblina sm:text-lg',
}
