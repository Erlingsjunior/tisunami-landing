import { type FormEvent, useEffect, useState } from 'react'
import type { FaseDoPainel } from '@/components/Painel/Painel.types'
import type { CartaoDoTime } from '@/services/cartaoDaEquipe'
import {
  cadastrarPessoa,
  entrarNoPainel,
  fazerPrimeiroAcesso,
  novaPessoaSchema,
  primeiroAcessoSchema,
  removerPessoa,
  sairDoPainel,
  situacaoDoPainel,
} from '@/services/painel'
import type { PainelTemplateProps } from '@/templates/PainelTemplate/PainelTemplate.types'
import { cargoNoCartao } from '@/utils/cartaoDaEquipe'
import { errosPorCampo, lerFormulario } from '@/utils/formulario'
import { formatarTelefone } from '@/utils/telefone'

/**
 * Toda a lógica do painel: descobre se é primeiro acesso, login ou se já está
 * dentro; cria a entrada, confere a senha, cadastra e remove gente do time.
 */
export function usePainel(dados: PainelTemplateProps) {
  const [fase, setFase] = useState<FaseDoPainel>('carregando')
  const [nome, setNome] = useState('')
  const [equipe, setEquipe] = useState<CartaoDoTime[]>([])
  const [codigoNovo, setCodigoNovo] = useState<string | null>(null)
  const [campos, setCampos] = useState<Partial<Record<string, string>>>({})
  const [senhaErrada, setSenhaErrada] = useState(false)
  const [falhou, setFalhou] = useState(false)
  const [ocupado, setOcupado] = useState(false)
  const [confirmando, setConfirmando] = useState<string | null>(null)
  const mensagens = dados.painel.erros

  const atualizar = async () => {
    try {
      const situacao = await situacaoDoPainel()
      setNome(situacao.nome ?? '')
      setEquipe(situacao.equipe)
      if (!situacao.configurado) setFase('primeiro')
      else setFase(situacao.logado ? 'dentro' : 'login')
    } catch {
      setFalhou(true)
      setFase('login')
    }
  }

  // biome-ignore lint/correctness/useExhaustiveDependencies: roda uma vez, quando a página abre
  useEffect(() => {
    atualizar()
  }, [])

  // Roda uma ação com o servidor cuidando do "ocupado" e da falha.
  const comServidor = async (acao: () => Promise<void>) => {
    if (ocupado) return
    setOcupado(true)
    setFalhou(false)
    try {
      await acao()
    } catch {
      setFalhou(true)
    } finally {
      setOcupado(false)
    }
  }

  const aoPrimeiroAcesso = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    const validacao = primeiroAcessoSchema.safeParse(
      lerFormulario(evento.currentTarget),
    )
    if (!validacao.success) {
      setCampos(errosPorCampo(validacao.error, mensagens))
      return
    }
    setCampos({})
    comServidor(async () => {
      await fazerPrimeiroAcesso({ data: validacao.data })
      await atualizar()
    })
  }

  const aoEntrar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    const senha = String(new FormData(evento.currentTarget).get('senha') ?? '')
    comServidor(async () => {
      const { ok } = await entrarNoPainel({ data: { senha } })
      setSenhaErrada(!ok)
      if (ok) await atualizar()
    })
  }

  const aoCadastrar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    const formulario = evento.currentTarget
    const validacao = novaPessoaSchema.safeParse(lerFormulario(formulario))
    if (!validacao.success) {
      setCampos(errosPorCampo(validacao.error, mensagens))
      return
    }
    setCampos({})
    setCodigoNovo(null)
    comServidor(async () => {
      const resposta = await cadastrarPessoa({ data: validacao.data })
      if (!resposta.ok) {
        // A sessão venceu: volta ao login.
        setFase('login')
        return
      }
      setEquipe(resposta.equipe)
      setCodigoNovo(resposta.codigo)
      formulario.reset()
    })
  }

  // Remover pede dois cliques: o primeiro arma, o segundo confirma.
  const aoRemover = (codigo: string) => () => {
    if (confirmando !== codigo) {
      setConfirmando(codigo)
      return
    }
    setConfirmando(null)
    comServidor(async () => {
      const resposta = await removerPessoa({ data: { codigo } })
      if (resposta.ok) setEquipe(resposta.equipe)
      else setFase('login')
    })
  }

  const sair = () =>
    comServidor(async () => {
      await sairDoPainel()
      setEquipe([])
      setFase('login')
    })

  return {
    titulo: dados.titulo,
    marca: dados.marca,
    atalho: dados.atalho,
    acao:
      fase === 'dentro' ? { rotulo: dados.sair, aoClicar: sair } : undefined,
    painel: {
      ...dados.painel,
      fase,
      nome,
      equipe: equipe.map((pessoa) => ({
        codigo: pessoa.codigo,
        nome: pessoa.nome,
        cargo: cargoNoCartao(pessoa),
        telefone: pessoa.telefone ? formatarTelefone(pessoa.telefone) : null,
        href: `/cartao/${pessoa.codigo.toLowerCase()}`,
        confirmando: confirmando === pessoa.codigo,
      })),
      codigoNovo,
      campos,
      senhaErrada,
      falhou,
      ocupado,
      aoPrimeiroAcesso,
      aoEntrar,
      aoCadastrar,
      aoRemover,
    },
  }
}
