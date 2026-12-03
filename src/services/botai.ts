/**
 * Ligação com o motor do BotAí (API própria, roda fora da Vercel).
 * Em produção, VITE_BOTAI_API_URL aponta para o endereço público do motor.
 */
export const BOTAI_API =
  (import.meta.env.VITE_BOTAI_API_URL as string | undefined)?.replace(
    /\/$/,
    '',
  ) ?? 'http://localhost:3001'

/** O motor não respondeu (desligado, sem internet, túnel fora do ar). */
export class MotorForaDoAr extends Error {}

export type EtapaOnboarding =
  | 'coletando'
  | 'resumo'
  | 'revisao'
  | 'test-drive'
  | 'ativo'
  | 'premium'

export type SessaoOnboarding = {
  id: string
  stage: EtapaOnboarding
  progress: { done: number; total: number; pct: number }
  profile: string
  catalogs: { key: string; titulo: string }[]
  clientId: string | null
  payment: {
    plan: string
    firstPayment: number
    dueDate: string
    status: string
  } | null
  qa: { passed: number; total: number } | null
  /** respostas prontas para o dono tocar (motor novo; o antigo não manda) */
  sugestoes?: string[]
  /** reação (like) do Dave na última mensagem do dono */
  reacao?: string | null
}

/** Resposta do bot no test-drive: texto com [[opções]] tocáveis, atalhos e reação */
export type RespostaTeste = {
  reply: string
  sugestoes?: string[]
  reacao?: string | null
}

type RespostaDave = { session: SessaoOnboarding; reply: string }

async function chamar<T>(caminho: string, corpo?: unknown): Promise<T> {
  let resposta: Response
  try {
    resposta = await fetch(`${BOTAI_API}${caminho}`, {
      method: corpo === undefined ? 'GET' : 'POST',
      headers:
        corpo === undefined
          ? undefined
          : { 'Content-Type': 'application/json' },
      body: corpo === undefined ? undefined : JSON.stringify(corpo),
    })
  } catch {
    throw new MotorForaDoAr('motor fora do ar')
  }
  const dados = await resposta.json().catch(() => ({}))
  if (!resposta.ok) throw new Error(dados.error ?? `Erro ${resposta.status}`)
  return dados as T
}

export const botai = {
  iniciar: (dados: {
    empresa: string
    dificuldades: string
    whatsapp: string
  }) => chamar<RespostaDave>('/api/onboarding/start', dados),
  enviar: (id: string, text: string) =>
    chamar<RespostaDave>(`/api/onboarding/${id}/message`, { text }),
  planilha: (id: string, catalogo: string, csv: string) =>
    chamar<RespostaDave & { report: { ok: boolean } }>(
      `/api/onboarding/${id}/catalog`,
      { catalogo, csv },
    ),
  testDrive: (id: string, text: string) =>
    chamar<RespostaTeste>(`/api/onboarding/${id}/testdrive`, {
      text,
      formato: 'rico',
    }),
  pagar: (id: string) =>
    chamar<{ status: string; simulated?: boolean; message: string }>(
      `/api/onboarding/${id}/pay`,
      {},
    ),
  conversarNoSite: (clientId: string, sessionId: string, text: string) =>
    chamar<{ replies: string[]; humanTakeover: boolean }>('/api/web-chat', {
      clientId,
      sessionId,
      text,
    }),
  modelo: (perfil: string, catalogo: string) =>
    `${BOTAI_API}/api/modelos/${perfil}/${catalogo}.csv`,
}
