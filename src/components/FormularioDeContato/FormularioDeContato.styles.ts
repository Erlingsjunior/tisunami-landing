import { cva } from 'class-variance-authority'

// O formulário de contato do site. Na seção Contato ele é grande, como um
// cartaz; dentro da janela (compacto) os campos ficam mais justos.
const compacto = (sim: string, nao: string) =>
  cva('', {
    variants: { compacto: { true: sim, false: nao } },
    defaultVariants: { compacto: false },
  })

export const formularioDeContatoStyles = {
  // Durante o envio os campos recuam e travam: fica claro que a mensagem já
  // saiu das mãos de quem escreveu. O último filho é o rodapé, com o botão.
  formulario: compacto(
    'flex flex-col gap-7 *:transition-opacity *:duration-300 data-[enviando=true]:[&>*:not(:last-child)]:pointer-events-none data-[enviando=true]:[&>*:not(:last-child)]:opacity-40',
    'flex flex-col gap-12 *:transition-opacity *:duration-300 data-[enviando=true]:[&>*:not(:last-child)]:pointer-events-none data-[enviando=true]:[&>*:not(:last-child)]:opacity-40',
  ),
  dupla: compacto(
    'grid gap-7 sm:grid-cols-2 sm:gap-x-8',
    'grid gap-12 sm:grid-cols-2 sm:gap-x-14',
  ),
  campo: 'flex min-w-0 flex-col',
  // Mesmo campo, como grupo de opções (fieldset sem a largura mínima do navegador).
  grupo: 'flex min-w-0 flex-col',
  rotulo:
    'flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs font-medium uppercase tracking-[0.22em] text-neblina',
  ordem: 'font-mono text-onda',
  opcional: 'text-[0.6875rem] normal-case tracking-normal text-neblina/60',
  // O campo é só uma linha; ao focar, a corrente enche a linha da esquerda para a direita.
  linhaDagua:
    "relative after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-onda after:shadow-[0_0_14px_rgb(47_240_222/0.8)] after:transition-transform after:duration-500 after:ease-out after:content-[''] focus-within:after:scale-x-100",
  entrada: compacto(
    'block w-full scroll-mb-32 rounded-none border-0 border-b border-espuma/20 bg-transparent px-0 pt-2 pb-3 text-lg text-espuma outline-none transition-colors duration-300 placeholder:text-neblina/35 hover:border-espuma/45 aria-invalid:border-[#ff8f7a]',
    'block w-full rounded-none border-0 border-b border-espuma/20 bg-transparent px-0 pt-4 pb-5 text-xl text-espuma outline-none transition-colors duration-300 placeholder:text-neblina/35 hover:border-espuma/45 aria-invalid:border-[#ff8f7a] sm:text-2xl',
  ),
  areaTexto: compacto(
    'min-h-24 resize-none leading-relaxed',
    'min-h-36 resize-none leading-relaxed',
  ),
  erro: 'pt-3 text-sm text-[#ffb3a3]',
  opcoes: compacto('flex flex-wrap gap-2 pt-4', 'flex flex-wrap gap-3 pt-6'),
  opcao: 'relative',
  // A caixa de marcar fica invisível por cima da pílula: clique e teclado
  // continuam nativos, e dá para marcar quantas quiser.
  opcaoEntrada:
    'peer absolute inset-0 cursor-pointer appearance-none rounded-full outline-none',
  opcaoRotulo: compacto(
    'block rounded-full border border-espuma/20 px-4 py-2 text-sm text-espuma/85 transition-colors duration-300 peer-hover:border-espuma/50 peer-checked:border-onda peer-checked:bg-onda peer-checked:font-semibold peer-checked:text-abismo peer-focus-visible:ring-2 peer-focus-visible:ring-onda/60',
    'block rounded-full border border-espuma/20 px-5 py-2.5 text-sm text-espuma/85 transition-colors duration-300 peer-hover:border-espuma/50 peer-checked:border-onda peer-checked:bg-onda peer-checked:font-semibold peer-checked:text-abismo peer-focus-visible:ring-2 peer-focus-visible:ring-onda/60 sm:text-base',
  ),
  // Armadilha para robôs: fora da tela, fora do teclado e do leitor de tela.
  armadilha: 'absolute -left-[200vw] size-px overflow-hidden opacity-0',
  rodape: compacto('flex flex-col gap-4', 'flex flex-col gap-6 pt-2'),
  acao: 'inline-flex min-h-16 items-center justify-center gap-4 self-start rounded-full bg-onda px-10 text-lg font-semibold text-abismo transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espuma active:scale-[0.98] disabled:cursor-progress disabled:hover:scale-100 motion-safe:disabled:animate-pulse max-sm:w-full',
  /** No compacto o botão é a pílula cheia de água; aqui só a largura. */
  acaoDeAgua: 'flex max-sm:*:w-full',
  seta: 'size-5',
  girando: 'size-5 motion-safe:animate-spin',
  // O aviso de envio: uma gota de luz correndo no trilho e o recado embaixo.
  aguarde: 'flex max-w-md flex-col gap-3 text-base text-neblina',
  aguardeTrilho: 'block h-0.5 w-full overflow-hidden rounded-full bg-espuma/15',
  aguardeBarra:
    'block h-full w-[30%] rounded-full bg-onda shadow-[0_0_14px_rgb(47_240_222/0.9)] motion-safe:animate-[envio-corre_1.3s_ease-in-out_infinite] motion-reduce:w-full motion-reduce:opacity-60',
  falha:
    'rounded-2xl border border-[#ff8f7a]/40 bg-[#ff8f7a]/10 px-5 py-4 text-base text-[#ffd2c8]',
  sucesso: compacto(
    'flex flex-col items-center gap-5 py-6 text-center',
    'flex flex-col items-start gap-6 border-t border-onda/40 pt-10',
  ),
  /** Festa da mensagem enviada (só no compacto): um sino de luz que pulsa. */
  festa:
    'relative flex size-20 items-center justify-center rounded-full bg-onda/15 text-onda shadow-[0_0_40px_rgb(47_240_222/0.45)] before:absolute before:inset-0 before:rounded-full before:border before:border-onda/60 motion-safe:before:animate-ping',
  festaIcone:
    'size-9 motion-safe:animate-[fala-mola_0.7s_cubic-bezier(0.34,1.56,0.64,1)_both]',
  sucessoTitulo: compacto(
    'font-display text-[clamp(1.75rem,5vw,2.5rem)] font-black uppercase outline-none leading-[0.95] text-onda [font-stretch:112%]',
    'font-display text-[clamp(2rem,5vw,3.75rem)] font-black uppercase leading-[0.95] text-onda [font-stretch:112%]',
  ),
  sucessoDescricao: compacto(
    'max-w-md text-base leading-relaxed text-neblina sm:text-lg',
    'max-w-xl text-lg leading-relaxed text-neblina sm:text-xl',
  ),
  sucessoAcao:
    'rounded-full border border-espuma/25 px-7 py-3.5 text-base font-medium text-espuma transition-colors duration-300 hover:border-onda hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda',
}
