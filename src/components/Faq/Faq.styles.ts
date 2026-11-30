import { cva } from 'class-variance-authority'

export const faqStyles = {
  raiz: 'relative overflow-hidden bg-abismo px-5 py-24 sm:px-10 sm:py-36',
  // Os fios de água, escritos em código, passam por trás das perguntas: três
  // linhas espalhadas pela altura da seção, cada uma no seu ritmo.
  corrente: 'pointer-events-none absolute inset-0 opacity-70 sm:opacity-100',
  fio: cva('linhas-de-corrente absolute inset-x-0 h-80', {
    variants: {
      camada: {
        frente: 'top-[34%] opacity-55 [--passo:760px] [--tempo:12s]',
        meio: 'top-[4%] opacity-35 [--passo:1100px] [--tempo:21s]',
        fundo: 'top-[62%] opacity-30 [--passo:1180px] [--tempo:34s]',
      },
    },
  }),
  miolo:
    'relative mx-auto grid w-full max-w-[90rem] gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20',
  // No desktop o título acompanha a leitura das respostas.
  cabecalho: 'flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'text-balance font-display text-[clamp(2rem,5vw,4rem)] font-black uppercase leading-[0.95] text-espuma [font-stretch:112%]',
  descricao: 'max-w-md text-base leading-relaxed text-neblina sm:text-lg',
  lista: 'flex list-none flex-col border-t border-espuma/15 p-0',
  // Com o ponteiro (ou o foco) na pergunta, um fio de luz corre pela divisa.
  linha:
    'relative after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-onda after:shadow-[0_0_14px_rgb(47_240_222/0.9)] after:transition-[scale] after:duration-700 after:ease-out has-[summary:focus-visible]:after:scale-x-100 has-[summary:hover]:after:scale-x-100',
  // Cada pergunta é um <details> nativo: abre com clique ou teclado, sem JS,
  // e o atributo name faz uma fechar quando a outra abre.
  item: 'group border-b border-espuma/15 transition-colors duration-500 open:border-onda/60',
  pergunta:
    'group/pergunta flex cursor-pointer list-none items-baseline gap-4 py-6 text-left text-lg font-semibold text-espuma transition-colors duration-300 hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda group-open:text-onda sm:gap-6 sm:py-7 sm:text-xl [&::-webkit-details-marker]:hidden',
  ordem: 'font-mono text-xs font-medium tracking-[0.2em] text-onda',
  // A pergunta dá um passo à frente quando o ponteiro chega.
  texto:
    'flex-1 text-balance transition-[translate] duration-500 ease-out motion-safe:group-hover/pergunta:translate-x-1.5',
  // O sinal de mais pisca com o ponteiro em cima da pergunta, e gira até virar
  // um xis quando a resposta abre.
  sinal:
    'grid size-8 shrink-0 translate-y-1 place-items-center self-start rounded-full border border-espuma/20 text-neblina transition-[rotate,color,border-color,background-color] duration-500 group-hover/pergunta:border-onda group-hover/pergunta:bg-onda/10 group-hover/pergunta:text-onda group-focus-visible/pergunta:border-onda group-focus-visible/pergunta:text-onda group-open:rotate-45 group-open:border-onda group-open:text-onda motion-safe:group-hover/pergunta:animate-[sinal-pisca_0.85s_ease-in-out_infinite]',
  sinalIcone: 'size-3.5',
  resposta:
    'max-w-2xl pb-7 pl-9 text-base leading-relaxed text-neblina motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 motion-safe:duration-500 sm:pb-8 sm:pl-12 sm:text-lg',
}
