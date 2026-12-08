import { type FormEvent, useCallback, useEffect, useRef, useState } from 'react'
import {
  type AcaoDoAtendente,
  type AvisoNovo,
  avisosDaMudanca,
  comoResponde,
  type EtapaDoCliente,
  entenderPedido,
  falaDoCliente,
  mensagemPara,
  type PerguntaDoDono,
  publicoDe,
  respostaAoCliente,
  respostaAoDono,
  respostaDaPergunta,
  respostaDoAtendente,
  saudacaoAoCliente,
  type TipoDeMensagem,
} from '@/utils/atendenteDaSuite'
import {
  type Cliente,
  diaCurto,
  fichaDoCliente,
  hojeISO,
  horaAgora,
  mudancas,
  type Negocio,
  novoId,
  porId,
  primeiroNome,
} from '@/utils/suite'

export type CorpoDoItem =
  | ({ tipo: 'aviso' } & AvisoNovo)
  | { tipo: 'dono'; texto: string }
  | { tipo: 'atendente'; texto: string }
  /** o atendente escreveu para um cliente */
  | { tipo: 'enviada'; clienteId: string; texto: string }
  /** um cliente respondeu */
  | { tipo: 'cliente'; clienteId: string; texto: string; querPessoa: boolean }
export type ItemDaConversa = { id: string; hora: string } & CorpoDoItem
export type FalaDoFio = {
  id: string
  quem: 'cliente' | 'atendente' | 'dono'
  texto: string
  hora: string
}
export type AbaDoAtendente = 'conversa' | 'celular'

type Guardado = { itens: ItemDaConversa[]; fios: Record<string, FalaDoFio[]> }

const chave = (modelo: string) => `tisunami-suite-conversa-v2-${modelo}`
const MAXIMO = 140
/** quanto o atendente demora para responder (parece gente, não robô) */
const DEMORA = 900
const VAZIO: Guardado = { itens: [], fios: {} }

const lerGuardado = (modelo: string): Guardado => {
  try {
    const lido = JSON.parse(
      localStorage.getItem(chave(modelo)) ?? 'null',
    ) as Guardado | null
    if (lido && Array.isArray(lido.itens) && lido.fios) return lido
  } catch {
    // quebrado: começa limpo
  }
  return VAZIO
}

/**
 * O atendente do negócio dentro da suíte. Numa conversa só, com o dono:
 * - a cada mudança salva, compara o antes e o depois e avisa;
 * - entende pedidos ("avisa todo mundo da promoção") e escreve para cada
 *   cliente do jeito dele; as respostas sobem no chat, cada cliente com a sua cor;
 * - quem pede uma pessoa abre a conversa direta com o dono (o chat se divide);
 * - no "celular do cliente", quem testa faz o papel de um cliente.
 * Tudo o que ele combina vira mudança de verdade na suíte (marca, separa, confirma).
 */
export function useAtendenteDaSuite(
  negocio: Negocio,
  pronto: boolean,
  mudar: (fazer: (n: Negocio) => Negocio) => void,
  /** o painel está à vista na conversa (o que chega já foi lido) */
  vendo: (aba: AbaDoAtendente) => boolean,
) {
  const modelo = negocio.modelo
  const [guardados, setGuardados] = useState<Record<string, Guardado>>({})
  const [aba, setAba] = useState<AbaDoAtendente>('conversa')
  const [naoLidos, setNaoLidos] = useState(0)
  const [pensando, setPensando] = useState(false)
  const [foco, setFoco] = useState<string | null>(null)
  const [humano, setHumano] = useState<string | null>(null)
  const [clienteDigitando, setClienteDigitando] = useState<string | null>(null)
  // o celular de quem testa
  const [celular, setCelular] = useState<FalaDoFio[]>([])
  const [opcoes, setOpcoes] = useState<string[]>([])
  const [etapa, setEtapa] = useState<EtapaDoCliente>({ etapa: 'livre' })
  const [digitando, setDigitando] = useState(false)

  const atual = useRef(negocio)
  atual.current = negocio
  const anterior = useRef<Negocio | null>(null)
  const relogios = useRef<number[]>([])
  const vez = useRef(0)
  const vendoAgora = useRef(vendo)
  vendoAgora.current = vendo

  const conversa = guardados[modelo] ?? VAZIO

  // lê a conversa guardada do ramo aberto
  useEffect(() => {
    if (!pronto) return
    setGuardados((antes) =>
      antes[modelo] ? antes : { ...antes, [modelo]: lerGuardado(modelo) },
    )
    setFoco(null)
    setHumano(null)
    setCelular([])
    setOpcoes([])
    setEtapa({ etapa: 'livre' })
  }, [modelo, pronto])

  useEffect(() => {
    const g = guardados[modelo]
    if (!g) return
    try {
      localStorage.setItem(chave(modelo), JSON.stringify(g))
    } catch {
      // vale só nesta visita
    }
  }, [guardados, modelo])

  // ao sair da página, nenhuma resposta fica pendurada
  useEffect(
    () => () =>
      relogios.current.forEach((r) => {
        window.clearTimeout(r)
      }),
    [],
  )

  const depois = useCallback((ms: number, fazer: () => void) => {
    relogios.current.push(window.setTimeout(fazer, ms))
  }, [])

  const mexer = useCallback(
    (fazer: (g: Guardado) => Guardado) =>
      setGuardados((antes) => ({
        ...antes,
        [modelo]: fazer(antes[modelo] ?? VAZIO),
      })),
    [modelo],
  )

  const por = useCallback(
    (item: CorpoDoItem) => {
      mexer((g) => ({
        ...g,
        itens: [
          ...g.itens,
          { ...item, id: novoId(), hora: horaAgora() } as ItemDaConversa,
        ].slice(-MAXIMO),
      }))
      if (item.tipo !== 'dono' && !vendoAgora.current('conversa'))
        setNaoLidos((x) => x + 1)
    },
    [mexer],
  )

  const noFio = useCallback(
    (clienteId: string, quem: FalaDoFio['quem'], texto: string) =>
      mexer((g) => ({
        ...g,
        fios: {
          ...g.fios,
          [clienteId]: [
            ...(g.fios[clienteId] ?? []),
            { id: novoId(), quem, texto, hora: horaAgora() },
          ].slice(-40),
        },
      })),
    [mexer],
  )

  // ── avisos: compara o negócio a cada mudança salva ──
  useEffect(() => {
    if (!pronto) return
    const antes = anterior.current
    anterior.current = negocio
    if (!antes || antes === negocio) return
    for (const aviso of avisosDaMudanca(antes, negocio))
      por({ tipo: 'aviso', ...aviso })
  }, [negocio, pronto, por])

  useEffect(() => {
    if (vendo(aba)) setNaoLidos(0)
  })

  // ── o que o atendente faz na suíte por causa de uma resposta ──
  const fazer = useCallback(
    (c: Cliente, acao: AcaoDoAtendente) => {
      const hoje = hojeISO()
      mudar((n) => {
        let novo = n
        if (acao.marcar) {
          const { vaga, servicoId } = acao.marcar
          novo = mudancas.marcar(novo, {
            cliente: c.nome,
            servicoId,
            recursoId: vaga.recursoId,
            dia: vaga.dia,
            inicio: vaga.inicio,
            ate: vaga.ate,
            origem: 'bot',
          })
        }
        if (acao.separar) {
          const produto = porId(novo.produtos, acao.separar)
          novo = mudancas.novaTarefa(novo, {
            texto: `Separar ${produto?.nome ?? 'pedido'} para ${c.nome}`,
            etapas: ['Separar e etiquetar', 'Entregar e receber'],
            dia: hoje,
            hora: '',
            prioridade: 'normal',
            responsavelId: '',
            clienteId: c.id,
          })
        }
        if (acao.confirmar)
          novo = mudancas.situacao(novo, acao.confirmar, 'confirmado')
        if (acao.esperar)
          novo = mudancas.esperar(novo, {
            clienteId: c.id,
            servicoId: acao.esperar,
            dia: hoje,
            deHora: '',
            ateHora: '',
            recursoId: '',
          })
        if (acao.aprender)
          novo = mudancas.aprender(novo, c.id, acao.aprender, hoje)
        return novo
      })
    },
    [mudar],
  )

  // ── o atendente escreve para os clientes (um ou a lista toda) ──
  const enviar = useCallback(
    (tipo: TipoDeMensagem, para: 'todos' | string[], texto = '') => {
      const n = atual.current
      const lista: Cliente[] =
        para === 'todos'
          ? publicoDe(n, tipo)
          : para
              .map((id) => porId(n.clientes, id))
              .filter((c): c is Cliente => Boolean(c))
      const comMensagem = lista
        .map((c) => ({ c, texto: mensagemPara(n, c.id, tipo, texto) }))
        .filter((x) => x.texto)
      const r = n.rotulos
      const nada: Record<TipoDeMensagem, string> = {
        promocao:
          'Não tem promoção valendo. Ponha um preço de promoção no Catálogo e eu aviso.',
        lembrete: `Ninguém com ${r.atendimento} para hoje ou amanhã esperando lembrete. Tudo confirmado!`,
        volta: `Nenhum ${r.cliente} sumido agora. Todo mundo voltando direitinho.`,
        parabens: 'Ninguém faz aniversário hoje.',
        livre: 'Para quem eu mando? Diga o nome ou "todo mundo".',
      }
      setPensando(true)
      depois(DEMORA, () => {
        setPensando(false)
        if (!comMensagem.length) {
          por({ tipo: 'atendente', texto: nada[tipo] })
          return
        }
        por({
          tipo: 'atendente',
          texto:
            comMensagem.length === 1
              ? `Mandei para ${primeiroNome(comMensagem[0]?.c.nome ?? '')}, do jeito dele. Te conto o que responder.`
              : `Mandando para ${comMensagem.length} ${r.clientes}, cada um do seu jeito. As respostas vão subindo aqui. 👇`,
        })
        const placar = {
          responderam: 0,
          marcaram: 0,
          pessoa: 0,
          total: comMensagem.length,
        }
        let ultima = 0
        comMensagem.forEach(({ c, texto: mensagem }, i) => {
          depois(500 + i * 450, () => {
            por({ tipo: 'enviada', clienteId: c.id, texto: mensagem })
            noFio(c.id, 'atendente', mensagem)
            if (tipo === 'lembrete') {
              const proximo = fichaDoCliente(atual.current, c.id).proximo
              if (proximo) mudar((x) => mudancas.lembrar(x, [proximo.id]))
            }
          })
          const jeito = comoResponde(c, tipo, vez.current++)
          if (jeito === 'calado') return
          const quando =
            2600 +
            i * 500 +
            ((c.id.charCodeAt(1) * 977 + vez.current * 131) % 6000)
          ultima = Math.max(ultima, quando)
          depois(quando - 1400, () => setClienteDigitando(c.id))
          depois(quando, () => {
            setClienteDigitando(null)
            const fala = falaDoCliente(c, jeito, tipo)
            placar.responderam++
            if (jeito === 'humano') placar.pessoa++
            por({
              tipo: 'cliente',
              clienteId: c.id,
              texto: fala,
              querPessoa: jeito === 'humano',
            })
            noFio(c.id, 'cliente', fala)
            if (jeito === 'humano') setHumano((h) => h ?? c.id)
          })
          depois(quando + 1300, () => {
            const cliente = porId(atual.current.clientes, c.id) ?? c
            const acao = respostaDoAtendente(
              atual.current,
              cliente,
              jeito,
              tipo,
            )
            if (acao.marcar) placar.marcaram++
            por({ tipo: 'enviada', clienteId: c.id, texto: acao.fala })
            noFio(c.id, 'atendente', acao.fala)
            fazer(cliente, acao)
          })
        })
        if (comMensagem.length > 1)
          depois(ultima + 2600, () =>
            por({
              tipo: 'atendente',
              texto: `Resumo: ${placar.responderam} de ${placar.total} responderam${placar.marcaram ? `, ${placar.marcaram} já marcaram` : ''}${placar.pessoa ? `, ${placar.pessoa} pediram uma pessoa` : ''}. Quem não respondeu eu chamo de novo amanhã.`,
            }),
          )
      })
    },
    [depois, fazer, mudar, noFio, por],
  )

  const responder = useCallback(
    (texto: string) => {
      setPensando(true)
      depois(DEMORA, () => {
        setPensando(false)
        por({ tipo: 'atendente', texto })
      })
    },
    [depois, por],
  )

  /** O dono pede algo ao atendente (escrito ou num botão). */
  const pedir = useCallback(
    (texto: string) => {
      const limpo = texto.trim()
      if (!limpo) return
      por({ tipo: 'dono', texto: limpo })
      const pedido = entenderPedido(atual.current, limpo, foco)
      if (pedido.tipo === 'mensagem')
        enviar(pedido.mensagem, pedido.para, pedido.texto)
      else if (pedido.tipo === 'pergunta')
        responder(respostaDaPergunta(atual.current, pedido.qual))
      else
        responder(
          'Posso avisar das promoções, mandar lembretes, chamar quem sumiu, dar parabéns, ou contar o resumo, o caixa e quem trabalha hoje. Para escrever a alguém, diga o nome (ex.: "avisa a Carla que chegou a cor nova").',
        )
    },
    [enviar, foco, por, responder],
  )

  const perguntar = (qual: PerguntaDoDono) =>
    responder(respostaDaPergunta(atual.current, qual))

  /** Vindo da ficha do cliente: o atendente fica pronto para falar com ele. */
  const falarCom = useCallback(
    (clienteId: string) => {
      const n = atual.current
      const c = porId(n.clientes, clienteId)
      if (!c) return
      setAba('conversa')
      setFoco(clienteId)
      const ficha = fichaDoCliente(n, clienteId)
      const levar = ficha.maisComprados[0]?.produto?.nome
      responder(
        [
          `Pronto para falar com ${c.nome}.`,
          ficha.ultima ? `Última vez: ${diaCurto(ficha.ultima.dia)}.` : '',
          levar ? `Costuma levar ${levar}.` : '',
          c.gostos.length
            ? `Gosta de ${c.gostos.slice(0, 2).join(' e ')}.`
            : '',
          'O que eu mando? Escreva do seu jeito que eu ajeito, ou toque numa sugestão.',
        ]
          .filter(Boolean)
          .join(' '),
      )
    },
    [responder],
  )

  // ── conversa direta: o dono fala com o cliente ──
  const falarDireto = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    const campo = evento.currentTarget.elements.namedItem(
      'direto',
    ) as HTMLInputElement | null
    const texto = campo?.value.trim() ?? ''
    if (!texto || !humano || !campo) return
    campo.value = ''
    const c = porId(atual.current.clientes, humano)
    noFio(humano, 'dono', texto)
    if (!c) return
    const quem = humano
    depois(1200, () => setClienteDigitando(quem))
    depois(3000, () => {
      setClienteDigitando(null)
      noFio(quem, 'cliente', respostaAoDono(c, vez.current++))
    })
  }

  const devolver = () => {
    const c = humano ? porId(atual.current.clientes, humano) : null
    setHumano(null)
    if (c) {
      mudar((n) =>
        mudancas.aprender(
          n,
          c.id,
          `Conversou com a equipe em ${diaCurto(hojeISO())}.`,
          hojeISO(),
        ),
      )
      responder(
        `Voltei a cuidar da conversa com ${primeiroNome(c.nome)}. Anotei na ficha.`,
      )
    }
  }

  const aoPedir = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    const campo = evento.currentTarget.elements.namedItem(
      'pedido',
    ) as HTMLInputElement | null
    if (!campo) return
    pedir(campo.value)
    campo.value = ''
  }

  // ── o celular de quem testa (faz o papel de um cliente) ──
  const enviarComoCliente = (texto: string) => {
    const limpo = texto.trim()
    if (!limpo || digitando) return
    setCelular((c) => [
      ...c,
      { id: novoId(), quem: 'cliente', texto: limpo, hora: horaAgora() },
    ])
    setOpcoes([])
    setDigitando(true)
    const comecoDeAssunto = etapa.etapa === 'livre'
    depois(DEMORA, () => {
      const r = respostaAoCliente(atual.current, etapa, limpo)
      setDigitando(false)
      setCelular((c) => [
        ...c,
        { id: novoId(), quem: 'atendente', texto: r.fala, hora: horaAgora() },
      ])
      setOpcoes(r.opcoes)
      setEtapa(r.etapa)
      if (r.marcar) {
        const { cliente, servicoId, vaga } = r.marcar
        mudar((n) =>
          mudancas.marcar(n, {
            cliente,
            servicoId,
            recursoId: vaga.recursoId,
            dia: vaga.dia,
            inicio: vaga.inicio,
            ate: vaga.ate,
            origem: 'bot',
          }),
        )
      }
      if (r.chamarPessoa)
        por({
          tipo: 'aviso',
          tom: 'alerta',
          texto: `Um cliente no WhatsApp pediu uma pessoa: "${limpo}". Responda pelo celular do cliente.`,
        })
      else if (comecoDeAssunto)
        por({
          tipo: 'aviso',
          tom: 'cliente',
          texto: `Cliente no WhatsApp: "${limpo}". Estou atendendo.`,
        })
    })
  }

  const aoEnviarComoCliente = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    const campo = evento.currentTarget.elements.namedItem(
      'mensagem',
    ) as HTMLInputElement | null
    if (!campo) return
    enviarComoCliente(campo.value)
    campo.value = ''
  }

  const escolherAba = (qual: AbaDoAtendente) => {
    setAba(qual)
    if (qual === 'celular' && !celular.length) {
      const s = saudacaoAoCliente(atual.current)
      setCelular([
        { id: novoId(), quem: 'atendente', texto: s.fala, hora: horaAgora() },
      ])
      setOpcoes(s.opcoes)
      setEtapa(s.etapa)
    }
  }

  const recomecar = () => {
    relogios.current.forEach((r) => {
      window.clearTimeout(r)
    })
    relogios.current = []
    setGuardados((antes) => ({ ...antes, [modelo]: VAZIO }))
    try {
      localStorage.removeItem(chave(modelo))
    } catch {
      // nada guardado
    }
    setFoco(null)
    setHumano(null)
    setCelular([])
    setOpcoes([])
    setEtapa({ etapa: 'livre' })
    setNaoLidos(0)
    anterior.current = null
  }

  return {
    itens: conversa.itens,
    fios: conversa.fios,
    aba,
    escolherAba,
    naoLidos,
    pensando,
    clienteDigitando,
    foco,
    tirarFoco: () => setFoco(null),
    humano,
    atender: (clienteId: string) => setHumano(clienteId),
    devolver,
    falarDireto,
    pedir,
    aoPedir,
    perguntar,
    enviar,
    falarCom,
    celular,
    opcoes,
    digitando,
    enviarComoCliente,
    aoEnviarComoCliente,
    recomecar,
  }
}

export type Atendente = ReturnType<typeof useAtendenteDaSuite>
