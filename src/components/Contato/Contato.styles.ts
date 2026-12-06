import { cva } from 'class-variance-authority'

export const contatoStyles = {
  raiz: 'relative overflow-hidden bg-abismo px-5 pt-24 pb-32 sm:px-10 sm:pt-36 sm:pb-48',
  luz: 'luz-submersa pointer-events-none absolute inset-0',
  // A corrente passa por baixo da seção: é para onde a mensagem vai.
  corrente:
    'pointer-events-none absolute inset-x-0 bottom-0 h-[26vh] opacity-60',
  fio: cva('linhas-de-corrente absolute inset-x-0 h-full', {
    variants: {
      camada: {
        frente: 'top-[18%] opacity-45 [--passo:760px] [--tempo:12s]',
        meio: 'top-0 opacity-25 [--passo:1100px] [--tempo:21s]',
        fundo: '-top-[20%] opacity-15 [--passo:1180px] [--tempo:34s]',
      },
    },
  }),
  miolo: 'relative mx-auto flex w-full max-w-[90rem] flex-col gap-14 lg:gap-24',
  cabecalho: 'flex flex-col gap-5',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  // Título de ponta a ponta, como um cartaz; o formulário vem embaixo, com ar.
  titulo:
    'font-display text-[clamp(2.25rem,9.6vw,8.75rem)] font-black uppercase leading-[0.9] tracking-[-0.02em] text-espuma [font-stretch:112%] text-balance',
  linha: cva('', {
    variants: { destaque: { true: 'text-onda', false: '' } },
    defaultVariants: { destaque: false },
  }),
  corpo: 'grid gap-16 lg:grid-cols-12 lg:gap-x-20',
  // Entre os passos e o formulário, uma divisa fina no meio do vão: some nas
  // pontas e, de tempos em tempos, uma gota de luz desce por ela.
  lado: "relative flex flex-col gap-10 lg:col-span-4 lg:self-start lg:before:pointer-events-none lg:before:absolute lg:before:top-0 lg:before:-right-10 lg:before:h-14 lg:before:w-px lg:before:bg-[linear-gradient(180deg,transparent,#2ff0de,transparent)] lg:before:opacity-0 lg:before:shadow-[0_0_12px_rgb(47_240_222/0.9)] lg:before:content-[''] motion-safe:lg:before:animate-[divisa-desce_6s_ease-in-out_infinite] lg:after:pointer-events-none lg:after:absolute lg:after:inset-y-0 lg:after:-right-10 lg:after:w-px lg:after:bg-[linear-gradient(180deg,transparent,rgb(234_246_247/0.2)_16%,rgb(47_240_222/0.4)_50%,rgb(234_246_247/0.2)_84%,transparent)] lg:after:content-['']",
  descricao: 'text-lg leading-relaxed text-neblina sm:text-xl',
  passos: 'flex list-none flex-col p-0',
  passo:
    'flex items-baseline gap-5 border-t border-espuma/10 py-5 text-base text-espuma last:border-b sm:text-lg',
  passoOrdem: 'font-mono text-sm text-onda',
  area: 'lg:col-span-8',
}
