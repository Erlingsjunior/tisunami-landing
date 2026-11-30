/**
 * O cadastro do time. Só roda no servidor: a lista inteira nunca vai para o
 * navegador, que recebe um cartão por vez, pelo código.
 *
 * Para cadastrar alguém, acrescente uma linha. O código tem 6 caracteres e
 * nasce do cadastro: iniciais do nome + iniciais do time + ano de entrada
 * (Marcelo Mokrejs, Growth Vendas, 2026 = MMGV26). Se repetir, troque os
 * dois últimos dígitos. Telefone só com números, com 55 e DDD; sem telefone,
 * deixe null e o cartão sai sem o botão de ligar.
 */
export type PessoaDoTime = {
  codigo: string
  nome: string
  funcao: string
  time: string | null
  telefone: string | null
}

const equipe: PessoaDoTime[] = [
  {
    codigo: 'CEO001',
    nome: 'Erling Sriubas',
    funcao: 'Diretor e CEO',
    time: null,
    telefone: '5511995682825',
  },
  {
    codigo: 'MMGV26',
    nome: 'Marcelo Mokrejs',
    funcao: 'Novos negócios',
    time: 'Growth Vendas',
    telefone: null,
  },
]

export const acharNoTime = (codigo: string) =>
  equipe.find((pessoa) => pessoa.codigo === codigo.trim().toUpperCase()) ?? null
