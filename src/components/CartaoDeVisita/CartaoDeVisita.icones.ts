import type { TipoDeContato } from './CartaoDeVisita.types'

/** Traços (24×24, só contorno) dos ícones das ações do cartão. */
export const tracosDaAcao = {
  virar: [
    'M20 11a8 8 0 0 0-14.500-4.500L4 8',
    'M4 4v4h4',
    'M4 13a8 8 0 0 0 14.500 4.500L20 16',
    'M20 20v-4h-4',
  ],
  salvar: ['M12 4v11', 'm7 11 5 5 5-5', 'M5 20h14'],
  seta: ['M5 12h14', 'm13 6 6 6-6 6'],
}

/** Traços (24×24, só contorno) do ícone de cada tipo de contato. */
export const tracosDoIcone: Record<TipoDeContato, string[]> = {
  site: [
    'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
    'M3 12h18',
    'M12 3c2.500 2.600 3.800 5.600 3.800 9s-1.300 6.400-3.800 9c-2.500-2.600-3.800-5.600-3.800-9S9.500 5.600 12 3z',
  ],
  telefone: [
    'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  ],
  mensagem: ['M4 5h16v11H9l-5 4z'],
  email: ['M3 6h18v12H3z', 'm3 7 9 6 9-6'],
  whatsapp: [
    'M4 20l1.300-4.200A8 8 0 1 1 8.300 19z',
    'M9.500 9.200c0 2.600 2.700 5.300 5.300 5.300',
  ],
  linkedin: [
    'M4 4h16v16H4z',
    'M8 10.500V16',
    'M8 7.800v.2',
    'M12 16v-5.500',
    'M12 13c0-3.300 4-3.300 4 0v3',
  ],
  local: [
    'M12 21s7-6.200 7-11.500a7 7 0 1 0-14 0C5 14.800 12 21 12 21z',
    'M12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',
  ],
}
