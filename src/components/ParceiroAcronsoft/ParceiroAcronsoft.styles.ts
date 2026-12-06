import { cva } from 'class-variance-authority'

export const parceiroAcronsoftStyles = {
  raiz: 'relative bg-abismo px-5 py-24 sm:px-10 sm:py-32',
  // Painel grande no mesmo corpo dos painéis da home (Servicos), com uma
  // aurora nas cores das duas marcas andando em paralaxe por trás.
  painel:
    'relative isolate mx-auto flex w-full max-w-[90rem] flex-col gap-12 overflow-hidden rounded-[2rem] border border-espuma/10 bg-profundo/80 p-7 shadow-[0_40px_120px_-50px_rgb(37_115_249/0.45),0_0_80px_-30px_rgb(47_240_222/0.3)] transition-[border-color,box-shadow] duration-700 hover:border-onda/50 hover:shadow-[0_40px_140px_-40px_rgb(37_115_249/0.6),0_0_110px_-20px_rgb(47_240_222/0.45)] sm:p-10 lg:p-16',
  aurora: 'pointer-events-none absolute -inset-[15%] -z-10',
  manchaAzul:
    'absolute top-0 left-[8%] size-[45%] rounded-full bg-[#2573f9]/20 blur-[100px] motion-safe:animate-[prova-boia_10s_ease-in-out_infinite]',
  manchaLaranja:
    'absolute right-[6%] bottom-[10%] size-[35%] rounded-full bg-[#ff8a3d]/12 blur-[110px] motion-safe:animate-[prova-boia_12s_ease-in-out_-5s_infinite]',
  manchaAgua:
    'absolute top-[30%] right-[30%] size-[35%] rounded-full bg-onda/12 blur-[100px] motion-safe:animate-[prova-boia_9s_ease-in-out_-2s_infinite]',
  cabecalho: 'flex max-w-3xl flex-col gap-4',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2rem,6vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance',
  // Cada marca na sua cor: Acronsoft no azul do site dela (com um fio do laranja),
  // T.I.Sunami no verde-água do "T.I." do logo.
  marcaAcronsoft:
    'text-[#4d8dff] [text-shadow:0_0_24px_rgb(37_115_249/0.55),0_2px_0_rgb(255_138_61/0.55)]',
  marcaTisunami: 'text-onda [text-shadow:0_0_24px_rgb(47_240_222/0.45)]',
  descricao: 'text-base leading-relaxed text-neblina sm:text-lg',
  ofertas:
    'grid list-none items-stretch gap-5 p-0 sm:grid-cols-2 xl:grid-cols-4',
  // Cada oferta é um cartão vivo (cascata, luz no ponteiro, inclinação):
  // no hover sobe, a linha do topo acende correndo e o ícone faz o seu gesto.
  oferta:
    'cartao-vivo group/oferta flex flex-col gap-3 overflow-hidden rounded-[1.5rem] border border-espuma/10 bg-abismo/40 p-6 transition-[translate,scale,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-onda/40 active:scale-[0.97] active:border-onda/60',
  linha:
    'absolute inset-x-0 top-0 h-0.5 origin-left scale-x-[0.18] bg-[linear-gradient(90deg,#2f7bff,#2ff0de,#ff8a3d)] opacity-70 transition-[scale,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/oferta:scale-x-100 group-hover/oferta:opacity-100 group-active/oferta:scale-x-100',
  iconeCaixa:
    'grid size-12 place-items-center rounded-2xl border border-espuma/12 bg-onda/[0.06] transition-[border-color,box-shadow,background-color] duration-500 group-hover/oferta:border-onda/50 group-hover/oferta:bg-onda/15 group-hover/oferta:shadow-[0_0_26px_rgb(47_240_222/0.45)]',
  // O gesto de cada ícone: o capelo inclina, a lâmpada acende, a boia gira,
  // o </> pulsa.
  icone: cva(
    'size-6 text-onda transition-[rotate,scale,filter,color] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
    {
      variants: {
        jeito: {
          treinamento:
            'origin-bottom group-hover/oferta:-rotate-12 group-hover/oferta:scale-110',
          consultoria:
            'group-hover/oferta:scale-110 group-hover/oferta:text-[#ffd36b] group-hover/oferta:[filter:drop-shadow(0_0_10px_rgb(255_211_107/0.9))]',
          suporte:
            'duration-1000 group-hover/oferta:rotate-180 group-hover/oferta:scale-110',
          software:
            'group-hover/oferta:scale-110 motion-safe:group-hover/oferta:animate-[icone-pulsa_0.9s_ease-in-out_infinite]',
        },
      },
    },
  ),
  ofertaTitulo:
    'font-display text-xl font-extrabold uppercase leading-tight text-espuma [font-stretch:108%]',
  ofertaDescricao: 'text-base leading-relaxed text-neblina',
  rodape: 'flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between',
  // O botão nunca é espremido pelo texto ao lado: ele fica inteiro numa linha
  // e quem quebra é o texto (min-w-0). Abaixo de 1024 o texto vai para baixo.
  chamada:
    'flex min-w-0 flex-col items-start gap-4 lg:flex-row lg:items-center lg:gap-6 lg:[&>*:first-child]:shrink-0 lg:[&>*:first-child]:whitespace-nowrap',
  apoio: 'text-sm text-neblina',
  assinatura:
    'text-[0.6875rem] font-medium uppercase tracking-[0.24em] text-neblina/80',
}
