import { createServerFn } from '@tanstack/react-start'
import { type ContatoMensagem, contatoMensagemSchema } from './contato.schema'

const NAVEGADOR =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'

const umaLinha = (texto: string) => texto.replace(/\s+/g, ' ').trim()

/** Endereço público do site: o FormSubmit usa para saber de onde veio o formulário. */
function origemDoSite() {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const url =
    process.env.SITE_URL ||
    (vercel ? `https://${vercel}` : 'http://localhost:3000')
  return url.replace(/\/$/, '')
}

function campos(dados: ContatoMensagem) {
  return {
    Nome: umaLinha(dados.nome),
    'E-mail': dados.email,
    Empresa: umaLinha(dados.empresa) || '-',
    Interesse: umaLinha(dados.interesse) || '-',
    Mensagem: dados.mensagem,
  }
}

/** Via principal, a mesma do KARMIKA e da Tagged: FormSubmit, sem chave. */
async function peloFormSubmit(destino: string, dados: ContatoMensagem) {
  const origem = origemDoSite()
  const resposta = await fetch(
    `https://formsubmit.co/ajax/${encodeURIComponent(destino)}`,
    {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json',
        referer: `${origem}/`,
        origin: origem,
        'user-agent': NAVEGADOR,
      },
      body: JSON.stringify({
        _subject: `T.I.Sunami contato: ${umaLinha(dados.nome)}`,
        _template: 'table',
        _captcha: 'false',
        _replyto: dados.email,
        ...campos(dados),
      }),
    },
  )
  const corpo = await resposta.json().catch(() => ({}))
  const enviado = resposta.ok && String(corpo.success) !== 'false'
  if (!enviado) console.error('[contato] formsubmit', resposta.status, corpo)
  return enviado
}

/** Via de reserva: Web3Forms, só se a chave WEB3FORMS_KEY existir. */
async function peloWeb3Forms(chave: string, dados: ContatoMensagem) {
  const resposta = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      access_key: chave,
      subject: `T.I.Sunami contato: ${umaLinha(dados.nome)}`,
      from_name: 'T.I.Sunami',
      replyto: dados.email,
      ...campos(dados),
    }),
  })
  const corpo = await resposta.json().catch(() => ({}))
  const enviado = resposta.ok && corpo.success !== false
  if (!enviado) console.error('[contato] web3forms', resposta.status, corpo)
  return enviado
}

/**
 * Recebe o formulário de contato e manda por e-mail. Roda só no servidor:
 * o endereço de destino vem de variável de ambiente e nunca chega ao navegador.
 *   CONTATO_DESTINO  e-mail que recebe as mensagens
 *   WEB3FORMS_KEY    opcional, via de reserva
 *   SITE_URL         opcional, endereço público do site
 * Na primeira mensagem de um site novo, o FormSubmit manda um e-mail pedindo
 * para ativar o formulário: é só clicar em "Activate".
 */
export const enviarContato = createServerFn({ method: 'POST' })
  .validator((dados: unknown) => contatoMensagemSchema.parse(dados))
  .handler(async ({ data }) => {
    // Robô preencheu a armadilha: responde como sucesso e não envia nada.
    if (data.site) return { ok: true as const }

    const destino = process.env.CONTATO_DESTINO
    if (!destino) {
      console.error('[contato] falta a variável CONTATO_DESTINO')
      return { ok: false as const, motivo: 'configuracao' as const }
    }

    let enviado = false
    try {
      enviado = await peloFormSubmit(destino, data)
    } catch (erro) {
      console.error('[contato] formsubmit', erro)
    }

    const reserva = process.env.WEB3FORMS_KEY
    if (!enviado && reserva) {
      try {
        enviado = await peloWeb3Forms(reserva, data)
      } catch (erro) {
        console.error('[contato] web3forms', erro)
      }
    }

    return enviado
      ? { ok: true as const }
      : { ok: false as const, motivo: 'envio' as const }
  })
