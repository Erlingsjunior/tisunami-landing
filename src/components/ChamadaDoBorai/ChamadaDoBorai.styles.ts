// Mesmo ritmo das outras seções (escuro); só as telas do Boraí são claras:
// são capturas reais do app (em /public/borai), no idioma da página.
export const chamadaDoBoraiStyles = {
  // overflow-clip (e não hidden): o navegador não consegue empurrar a seção de lado
  // ao trazer algo à vista, e os celulares de lado nunca cortam o texto.
  raiz: 'relative overflow-clip bg-abismo px-5 py-24 sm:px-10 sm:py-32',
  /** Brilho de maré clara atrás do celular, para a tela "acender" a seção. */
  brilho:
    'pointer-events-none absolute right-[-10%] top-1/2 -z-0 size-[42rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(10_110_140/0.35),transparent_65%)] blur-2xl max-lg:right-1/2 max-lg:top-auto max-lg:bottom-0 max-lg:translate-x-1/2 max-lg:translate-y-1/4',
  miolo:
    'relative mx-auto grid w-full max-w-[90rem] items-center gap-14 xl:grid-cols-2 xl:gap-16',
  texto: 'flex flex-col gap-8',
  cabecalho: 'flex max-w-3xl flex-col gap-4',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2rem,6vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance',
  descricao: 'text-base leading-relaxed text-neblina sm:text-lg',
  passos: 'grid list-none gap-4 p-0 sm:grid-cols-3',
  passo:
    'cartao-vivo flex flex-col gap-2 rounded-[1.5rem] border border-espuma/12 bg-profundo/60 p-6 transition-colors duration-500 hover:border-onda/45',
  passoNumero: 'font-mono text-sm text-onda',
  passoTitulo:
    'font-display text-xl font-extrabold uppercase leading-tight text-espuma [font-stretch:108%]',
  passoTexto: 'text-sm leading-relaxed text-neblina',
  acoes: 'flex flex-wrap items-center gap-x-6 gap-y-3',
  nota: 'chip-vivo inline-flex items-center gap-2 text-sm text-neblina before:size-2 before:animate-pulse before:rounded-full before:bg-[#E9A23B] before:shadow-[0_0_12px_#E9A23B] motion-reduce:before:animate-none',

  // ── O leque de celulares do Boraí (tema claro) ──────────────────────────
  // useLequeDoBorai escreve --pos (-2 a 2, 0 é a frente) e --abs em cada
  // celular; daqui sai o leque: de lado, girado, mais fundo, menor e
  // desfocado. useObjetoFlutuante escreve --rx e --ry (a inclinação 3D).
  palco:
    'relative mx-auto flex w-full max-w-[44rem] touch-pan-y select-none flex-col items-center',
  inclina: 'w-full [perspective:1600px]',
  // O leque deixa o mouse passar: os celulares de trás ficam "atrás" dele no 3D.
  leque:
    'pointer-events-none relative mx-auto h-[32.75rem] w-full [transform-style:preserve-3d] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] sm:h-[42rem]',
  aparelho: [
    'pointer-events-auto absolute left-1/2 top-2 aspect-[9/19.5] w-[14.5rem] -ml-[7.25rem] origin-[50%_115%] sm:w-[18.75rem] sm:-ml-[9.375rem]',
    'rounded-[2.5rem] border border-white/15 bg-[#0d1418] p-2 sm:rounded-[2.75rem] sm:p-2.5',
    '[--passo:2.75rem] sm:[--passo:4.9rem]',
    '[transform:translateX(calc(var(--pos)*var(--passo)))_translateZ(calc(var(--abs)*-70px))_rotate(calc(var(--pos)*6deg))_scale(calc(1-var(--abs)*0.07))]',
    '[z-index:calc(10-var(--abs))] [filter:blur(calc(var(--abs)*1.4px))_brightness(calc(1-var(--abs)*0.14))] [opacity:calc(1-var(--abs)*0.12)] max-sm:[opacity:calc(1-var(--abs)*0.5)]',
    'shadow-[0_30px_70px_-30px_rgb(2_8_18/0.9)] data-[frente=true]:shadow-[0_40px_90px_-25px_rgb(10_110_140/0.75),0_0_60px_-20px_rgb(47_240_222/0.35)]',
    'transition-[transform,filter,opacity,box-shadow] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none data-[frente=false]:cursor-pointer',
  ].join(' '),
  /** A tela real do app (captura 375×812), encaixada no vidro do celular. */
  tela: 'block size-full rounded-[2rem] bg-[#F6F6F3] object-cover object-top sm:rounded-[2.2rem]',

  /** O aviso que cai na Suíte do dono: troca junto com o celular da frente. */
  suites: 'relative z-20 -mt-10 grid w-[88%] max-w-[21rem]',
  suite: [
    'flex items-center gap-3 rounded-2xl border border-onda/35 bg-profundo/95 px-4 py-3 text-sm text-espuma shadow-[0_20px_50px_-20px_rgb(47_240_222/0.45)] backdrop-blur [grid-area:1/1]',
    'transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none data-[frente=false]:pointer-events-none data-[frente=false]:translate-y-2 data-[frente=false]:opacity-0',
  ].join(' '),
  suiteIcone: 'size-5 shrink-0 text-onda',
  suiteFerramenta:
    'block text-[0.65rem] font-medium uppercase tracking-[0.2em] text-onda',

  /** Controles do leque: vidro claro, como os do carrossel. */
  pontos: 'm-0 mt-5 flex border-0 p-0 items-center justify-center',
  ponto: [
    'grid h-11 place-items-center px-1.5 outline-none',
    'before:block before:h-2.5 before:w-2.5 before:rounded-full before:border before:border-espuma/35 before:bg-espuma/20 before:backdrop-blur before:transition-all before:duration-500',
    'hover:before:bg-espuma/45 aria-pressed:before:w-7 aria-pressed:before:bg-espuma/80',
    'focus-visible:before:ring-2 focus-visible:before:ring-onda focus-visible:before:ring-offset-2 focus-visible:before:ring-offset-abismo',
  ].join(' '),
}
