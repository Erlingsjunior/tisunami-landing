import { cva } from 'class-variance-authority'
import { painelStyles } from '@/components/Painel/Painel.styles'

// O mesmo corpo do painel (vidro escuro sobre o mar, botão cheio de água);
// dentro, as quatro opções e a janela da escolhida.
export const areaDoTimeStyles = {
  ...painelStyles,
  raiz: cva(painelStyles.raiz({ largo: false }), {
    variants: {
      largo: {
        true: '!w-[min(96vw,72rem)]',
        false: '',
      },
    },
  }),
  opcoes: 'mt-7 grid list-none grid-cols-2 gap-3 p-0 lg:grid-cols-4',
  // Cada opção é um botão cheio: a escolhida brilha em água.
  opcao: cva(
    'flex h-full w-full cursor-pointer flex-col items-start gap-1.5 rounded-2xl border px-4 py-4 text-left transition-[background-color,border-color,box-shadow,scale] duration-300 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espuma',
    {
      variants: {
        ativa: {
          true: 'border-onda bg-onda text-abismo shadow-[0_0_40px_rgb(47_240_222/0.45)]',
          false:
            'border-onda/35 bg-onda/[0.12] text-espuma hover:border-onda hover:bg-onda/25',
        },
      },
    },
  ),
  opcaoTopo:
    'flex items-center gap-2 font-display text-lg font-black uppercase leading-none [font-stretch:110%]',
  opcaoIcone: 'size-5 shrink-0',
  opcaoTexto: cva('text-xs leading-snug', {
    variants: { ativa: { true: 'text-abismo/80', false: 'text-neblina' } },
  }),
  palco: 'mt-6',
  // Vidro: translúcido e embaçando o mar por trás, como o balão da Marina no site.
  moldura:
    'overflow-hidden rounded-2xl border border-espuma/15 bg-espuma/[0.06] shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)] backdrop-blur-xl',
  frame: 'block h-[min(72dvh,44rem)] w-full border-0 bg-transparent',
  espera:
    'flex h-[min(72dvh,44rem)] flex-col items-center justify-center gap-2 px-6 text-center text-sm text-neblina',
  esperaTitulo: 'text-base font-semibold text-espuma',
  dave: '-mx-7 sm:-mx-9',
}
