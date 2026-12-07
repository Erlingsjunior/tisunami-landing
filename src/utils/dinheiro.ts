const inteiro = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
})
const comCentavos = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
})

/**
 * 97 vira "R$ 97"; 72.75 vira "R$ 72,75". Os preços são sempre em reais,
 * em qualquer idioma do site. O espaço depois do "R$" não quebra.
 */
export function formatarReais(valor: number) {
  const centavos = Math.round(valor * 100) / 100
  return Number.isInteger(centavos)
    ? inteiro.format(centavos)
    : comCentavos.format(centavos)
}

/** Quanto sai de uma porcentagem (0.25 = 25%), arredondado no centavo. */
export function descontoEmReais(valor: number, taxa: number) {
  return Math.round(valor * taxa * 100) / 100
}
