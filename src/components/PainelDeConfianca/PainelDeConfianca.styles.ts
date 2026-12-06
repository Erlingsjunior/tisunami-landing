// O mesmo cartão das seções (ProdutoSecao): vidro escuro, borda fina.
export const painelDeConfiancaStyles = {
  // Estica até a altura do vizinho e reparte o conteúdo: prévia em cima,
  // frases no meio, passos embaixo.
  raiz: 'cartao-vivo flex flex-col justify-between gap-7 rounded-[1.5rem] border border-espuma/10 bg-profundo/80 p-7 backdrop-blur-sm sm:p-8',
  frases: 'flex list-none flex-col gap-3 p-0',
  // Cada frase entra em cascata (chip-vivo, animado por useVidaDaPagina).
  frase:
    'chip-vivo flex items-start gap-3 text-base leading-snug text-espuma sm:text-lg',
  marca:
    'mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-onda/15 text-onda shadow-[0_0_14px_rgb(47_240_222/0.35)]',
  marcaIcone: 'size-3.5',
  depois: 'flex flex-col gap-4 border-espuma/10 border-t pt-6',
  depoisTitulo:
    'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-xs',
  passos: 'flex list-none flex-col gap-3 p-0',
  passo: 'chip-vivo flex items-center gap-3 text-sm text-neblina sm:text-base',
  numero:
    'grid size-7 shrink-0 place-items-center rounded-full border border-onda/40 font-mono text-xs text-onda',
}
