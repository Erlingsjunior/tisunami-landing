import { cva } from 'class-variance-authority'

// O que as duas faces têm em comum: o corpo do cartão. Só a face à vista
// recebe clique: as camadas que boiam, inclinam e giram ficam no mesmo plano
// dela e, se pudessem ser clicadas, "roubariam" o clique de metade do cartão.
const face =
  'pointer-events-auto absolute inset-0 overflow-hidden rounded-[1.4rem] border border-onda/25 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9),0_0_70px_-24px_rgb(47_240_222/0.4)] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [container-type:size] data-[escondida=true]:pointer-events-none'

// Em pé o botão tem tamanho fixo; deitado, letra e respiro acompanham o
// tamanho do cartão (cqw), para a fileira de ações caber em qualquer tela.
const botao =
  'w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-[0.8125rem] font-semibold transition-[scale,background-color,color,border-color,box-shadow] duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espuma sm:w-auto sm:gap-[1cqw] sm:px-[2.6cqw] sm:py-[1.5cqw] sm:text-[clamp(0.5625rem,1.85cqw,0.875rem)]'

export const cartaoDeVisitaStyles = {
  raiz: 'relative flex w-full justify-center',
  // Em pé no celular (9:16, como a tela), deitado a partir do tablet. Cabe
  // sempre na altura da tela, mas nunca encolhe a ponto de não dar para ler.
  // A perspectiva é o que dá profundidade ao giro; o clique em qualquer ponto vira.
  palco:
    'relative aspect-[9/16] w-[max(17.5rem,min(86vw,21.5rem,calc((100dvh-9rem)*0.5625)))] cursor-pointer transition-[scale,opacity] duration-500 [perspective:1700px] data-[saindo=true]:scale-[1.08] data-[saindo=true]:opacity-0 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-12 motion-safe:duration-1000 sm:aspect-[8/5] sm:w-[max(28rem,min(88vw,46rem,calc((100dvh-15rem)*1.6)))]',
  // Boia devagar, como algo solto na água.
  boia: 'pointer-events-none size-full [transform-style:preserve-3d] motion-safe:animate-[cartao-boia_7s_ease-in-out_infinite]',
  // Inclina seguindo o ponteiro (o hook escreve as variáveis a cada quadro).
  inclina:
    'size-full [transform-style:preserve-3d] [transform:rotateX(calc(var(--inclina-x,0)*1deg))_rotateY(calc(var(--inclina-y,0)*1deg))]',
  // O giro em si: meia-volta com um leve excesso no fim, como cartão de verdade.
  giro: 'relative size-full transition-transform duration-[950ms] ease-[cubic-bezier(0.3,1.35,0.45,1)] [transform-style:preserve-3d] data-[virado=true]:[transform:rotateY(180deg)] motion-reduce:transition-none',

  frente: `${face} group grid cursor-pointer place-items-center bg-[radial-gradient(120%_90%_at_72%_0%,#0b3a52_0%,#061a2b_38%,#020812_78%)] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda`,
  verso: `${face} bg-[radial-gradient(120%_90%_at_18%_0%,#0a3040_0%,#051a28_40%,#020812_80%)] [transform:rotateY(180deg)]`,
  // O conteúdo do verso. Fica dentro da face para que as medidas em cq valham
  // pelo tamanho do cartão, em qualquer tela.
  // Em pé: uma coluna. Deitado: quem é, contatos e ações à esquerda; o QR
  // code, grande, ocupa a direita de cima a baixo.
  miolo:
    "relative flex size-full flex-col gap-[2.2cqh] p-[7.5cqw] sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:grid-rows-[auto_1fr_auto] sm:gap-x-[5.5cqw] sm:gap-y-[2.4cqh] sm:px-[8.5cqw] sm:py-[7.6cqw] sm:[grid-template-areas:'id_qr'_'contatos_qr'_'acoes_qr']",

  // Reflexo que anda pela superfície conforme o cartão inclina.
  brilho:
    'pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--brilho-x,72%)_var(--brilho-y,8%),rgb(234_246_247/0.15),transparent_52%)]',
  corrente: 'pointer-events-none absolute inset-x-0 bottom-0 h-[34%]',
  fio: cva('linhas-de-corrente absolute inset-x-0 h-full', {
    variants: {
      camada: {
        frente: 'top-0 opacity-40 [--passo:420px] [--tempo:9s]',
        fundo: 'top-[18%] opacity-20 [--passo:760px] [--tempo:21s]',
      },
    },
  }),

  selo: 'absolute top-[6cqw] right-[6cqw] rounded-full border border-espuma/20 bg-abismo/40 px-3 py-1.5 text-[0.625rem] font-medium uppercase tracking-[0.22em] text-espuma/85 sm:top-[4cqw] sm:right-[4cqw]',
  marca:
    'relative h-auto w-[86%] drop-shadow-[0_0_28px_rgb(47_240_222/0.22)] sm:w-[56%]',
  dica: 'absolute inset-x-0 bottom-[5cqh] flex items-center justify-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.24em] text-neblina transition-colors duration-300 group-hover:text-onda sm:bottom-[7cqh]',
  dicaIcone:
    'size-4 transition-[rotate] duration-700 motion-safe:group-hover:rotate-180',
  // O texto muda com o aparelho: "toque" e "salvar" no dedo, "clique" e
  // "baixar" no mouse.
  soNoToque: 'pointer-fine:hidden',
  soNoMouse: 'hidden pointer-fine:inline',

  // Em pé, símbolo e botão de virar ficam no alto; deitado, só o botão, no canto.
  cabeca:
    'flex items-center justify-between sm:absolute sm:top-[3.4cqw] sm:right-[3.4cqw]',
  simbolo:
    'h-[10.5cqw] w-auto drop-shadow-[0_0_14px_rgb(47_240_222/0.25)] sm:hidden',
  voltar:
    'grid size-10 cursor-pointer place-items-center rounded-full border border-espuma/20 text-neblina transition-[color,border-color,rotate] duration-500 hover:border-onda hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda motion-safe:hover:-rotate-180 sm:size-[clamp(1.75rem,5.4cqw,2.5rem)]',
  voltarIcone: 'size-4 sm:size-[clamp(0.75rem,2.2cqw,1rem)]',

  // Em pé, este bloco empilha quem é, o QR code e os contatos. Deitado ele
  // "some" (display: contents) e os três vão direto para a grade do verso.
  topo: "grid flex-1 content-evenly justify-items-center gap-[1.6cqh] text-center [grid-template-areas:'id'_'qr'_'contatos'] sm:contents sm:text-left",
  identidade:
    'flex min-w-0 flex-col items-center gap-[1.1cqh] [grid-area:id] sm:items-start sm:gap-[1.8cqh]',
  cargo:
    'text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-onda sm:text-[clamp(0.5625rem,1.65cqw,0.75rem)]',
  nome: 'text-balance font-display text-[clamp(1.5rem,12cqw,2.75rem)] font-black uppercase leading-[0.9] text-espuma [font-stretch:112%] data-[longo=true]:text-[clamp(1.1rem,8.2cqw,2rem)] sm:text-[clamp(1.25rem,6.6cqw,3.25rem)] sm:data-[longo=true]:text-[clamp(1rem,4.6cqw,2.25rem)]',
  empresa:
    'text-[0.75rem] leading-snug text-neblina sm:text-[clamp(0.625rem,1.9cqw,0.875rem)]',
  empresaNome: 'font-semibold text-espuma',

  // O QR code é a peça principal dos dois formatos. Deitado, uma divisa fina
  // o separa do texto.
  codigo:
    "flex flex-col items-center gap-[1.5cqh] [grid-area:qr] sm:relative sm:gap-[2.4cqh] sm:self-center sm:before:pointer-events-none sm:before:absolute sm:before:-inset-y-[3cqh] sm:before:-left-[2.75cqw] sm:before:w-px sm:before:bg-[linear-gradient(180deg,transparent,rgb(234_246_247/0.18)_18%,rgb(47_240_222/0.45)_50%,rgb(234_246_247/0.18)_82%,transparent)] sm:before:content-['']",
  codigoMoldura:
    'w-[min(50cqw,27cqh)] shrink-0 rounded-2xl bg-espuma p-[1.4cqw] shadow-[0_0_0_1px_rgb(47_240_222/0.35),0_0_54px_-6px_rgb(47_240_222/0.6)] sm:w-[min(31cqw,56cqh)] sm:p-[0.9cqw]',
  codigoImagem: 'block size-full text-abismo',
  codigoLegenda:
    'max-w-[78cqw] text-balance text-center text-[0.5625rem] font-medium uppercase leading-relaxed tracking-[0.2em] text-neblina sm:max-w-[31cqw] sm:text-[clamp(0.5rem,1.35cqw,0.625rem)]',

  // Em pé, os contatos dividem a largura em colunas iguais, cada um um botão
  // redondo com o nome embaixo; deitado, viram uma lista de ícone e texto.
  // O texto que some para os olhos fica para leitores de tela.
  contatos:
    'grid w-full list-none auto-cols-fr grid-flow-col justify-items-center gap-x-[1cqw] p-0 [grid-area:contatos] sm:flex sm:w-auto sm:flex-col sm:items-start sm:gap-[1.9cqh] sm:self-center',
  contato:
    'group/contato flex cursor-pointer flex-col items-center gap-1.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda sm:flex-row sm:gap-[1.6cqw]',
  contatoBolha:
    'grid size-11 place-items-center rounded-full border border-onda/35 bg-onda/[0.08] text-onda transition-[background-color,color,border-color,scale] duration-300 group-hover/contato:border-onda group-hover/contato:bg-onda group-hover/contato:text-abismo group-active/contato:scale-95 sm:size-auto sm:rounded-none sm:border-0 sm:bg-transparent sm:group-hover/contato:bg-transparent sm:group-hover/contato:text-onda',
  contatoIcone: 'size-5 shrink-0 sm:size-[clamp(0.8125rem,2.3cqw,1.125rem)]',
  contatoRotulo:
    'text-[clamp(0.5rem,2.6cqw,0.5625rem)] font-semibold uppercase tracking-[0.16em] text-neblina transition-colors duration-300 group-hover/contato:text-onda sm:sr-only',
  contatoTexto:
    'sr-only sm:not-sr-only sm:text-[clamp(0.625rem,1.9cqw,0.875rem)] sm:text-espuma sm:underline sm:decoration-onda/40 sm:underline-offset-4 sm:transition-colors sm:duration-300 sm:group-hover/contato:text-onda sm:group-hover/contato:decoration-onda',
  soEmPe: 'sm:hidden',

  acoes:
    'flex flex-col gap-2.5 [grid-area:acoes] sm:flex-row sm:items-center sm:gap-[1.4cqw]',
  // Em pé, "salvar" é um dos botões redondos; deitado, é este aqui.
  salvar: `hidden sm:inline-flex ${botao} border border-espuma/25 text-espuma hover:border-onda hover:text-onda`,
  entrar: `inline-flex ${botao} group/entrar bg-onda text-abismo hover:bg-espuma hover:shadow-[0_0_40px_rgb(47_240_222/0.55)]`,
  botaoIcone: 'size-4 shrink-0 sm:size-[clamp(0.75rem,2.1cqw,1rem)]',
  entrarSeta:
    'size-4 shrink-0 transition-[translate] duration-300 motion-safe:group-hover/entrar:translate-x-1 sm:size-[clamp(0.75rem,2.1cqw,1rem)]',

  // A saída: a água sobe do pé da tela, cobre tudo e a página troca por baixo.
  onda: 'pointer-events-none fixed inset-0 z-50 translate-y-[125%] bg-abismo transition-[translate] duration-[850ms] ease-[cubic-bezier(0.7,0,0.2,1)] data-[saindo=true]:translate-y-0',
  ondaCrista:
    'absolute inset-x-0 bottom-[calc(100%-1px)] h-[16vh] w-full text-abismo drop-shadow-[0_-6px_18px_rgb(47_240_222/0.55)]',
}
