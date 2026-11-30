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
  // Durante o envio os campos recuam e travam: fica claro que a mensagem já
  // saiu das mãos de quem escreveu. O último filho é o rodapé, com o botão.
  formulario:
    'flex flex-col gap-12 *:transition-opacity *:duration-300 data-[enviando=true]:[&>*:not(:last-child)]:pointer-events-none data-[enviando=true]:[&>*:not(:last-child)]:opacity-40',
  dupla: 'grid gap-12 sm:grid-cols-2 sm:gap-x-14',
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
  entrada:
    'block w-full rounded-none border-0 border-b border-espuma/20 bg-transparent px-0 pt-4 pb-5 text-xl text-espuma outline-none transition-colors duration-300 placeholder:text-neblina/35 hover:border-espuma/45 aria-invalid:border-[#ff8f7a] sm:text-2xl',
  areaTexto: 'min-h-36 resize-none leading-relaxed',
  erro: 'pt-3 text-sm text-[#ffb3a3]',
  opcoes: 'flex flex-wrap gap-3 pt-6',
  opcao: 'relative',
  // A caixa de marcar fica invisível por cima da pílula: clique e teclado
  // continuam nativos, e dá para marcar quantas quiser.
  opcaoEntrada:
    'peer absolute inset-0 cursor-pointer appearance-none rounded-full outline-none',
  opcaoRotulo:
    'block rounded-full border border-espuma/20 px-5 py-2.5 text-sm text-espuma/85 transition-colors duration-300 peer-hover:border-espuma/50 peer-checked:border-onda peer-checked:bg-onda peer-checked:font-semibold peer-checked:text-abismo peer-focus-visible:ring-2 peer-focus-visible:ring-onda/60 sm:text-base',
  // Armadilha para robôs: fora da tela, fora do teclado e do leitor de tela.
  armadilha: 'absolute -left-[200vw] size-px overflow-hidden opacity-0',
  rodape: 'flex flex-col gap-6 pt-2',
  acao: 'inline-flex min-h-16 items-center justify-center gap-4 self-start rounded-full bg-onda px-10 text-lg font-semibold text-abismo transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espuma active:scale-[0.98] disabled:cursor-progress disabled:hover:scale-100 motion-safe:disabled:animate-pulse max-sm:w-full',
  seta: 'size-5',
  girando: 'size-5 motion-safe:animate-spin',
  // O aviso de envio: uma gota de luz correndo no trilho e o recado embaixo.
  aguarde: 'flex max-w-md flex-col gap-3 text-base text-neblina',
  aguardeTrilho: 'block h-0.5 w-full overflow-hidden rounded-full bg-espuma/15',
  aguardeBarra:
    'block h-full w-[30%] rounded-full bg-onda shadow-[0_0_14px_rgb(47_240_222/0.9)] motion-safe:animate-[envio-corre_1.3s_ease-in-out_infinite] motion-reduce:w-full motion-reduce:opacity-60',
  falha:
    'rounded-2xl border border-[#ff8f7a]/40 bg-[#ff8f7a]/10 px-5 py-4 text-base text-[#ffd2c8]',
  sucesso: 'flex flex-col items-start gap-6 border-t border-onda/40 pt-10',
  sucessoTitulo:
    'font-display text-[clamp(2rem,5vw,3.75rem)] font-black uppercase leading-[0.95] text-onda [font-stretch:112%]',
  sucessoDescricao: 'max-w-xl text-lg leading-relaxed text-neblina sm:text-xl',
  sucessoAcao:
    'rounded-full border border-espuma/25 px-7 py-3.5 text-base font-medium text-espuma transition-colors duration-300 hover:border-onda hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda',
}
