import { cva } from 'class-variance-authority'

export const homeTemplateStyles = {
  pagina: 'min-h-dvh bg-abismo text-espuma',
  // O conteúdo passa por cima do rodapé, que fica preso atrás dele até o fim da página.
  conteudo: 'relative z-10 bg-abismo shadow-[0_3rem_6rem_rgb(0_0_0/0.65)]',
  // Fica atrás de todas as seções (que não têm fundo próprio): código que
  // acende e apaga no fundo do mar.
  codigo: 'pointer-events-none absolute inset-0 -z-10 overflow-hidden',
  lampejo: cva('codigo-no-fundo absolute inset-0', {
    variants: {
      vez: {
        a: '[--tempo:11s]',
        b: '[--atraso:-4s] [--tempo:13s] [background-position:420px_310px]',
        c: '[--atraso:-9s] [--tempo:17s] [background-position:-260px_560px]',
      },
    },
  }),
}
