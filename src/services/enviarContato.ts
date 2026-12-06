import { createServerFn } from '@tanstack/react-start'
import { type ContatoMensagem, contatoMensagemSchema } from './contato.schema'

const umaLinha = (texto: string) => texto.replace(/\s+/g, ' ').trim()

/**
 * Passo do servidor: valida a mensagem de novo, barra robôs e entrega o
 * endereço do formulário no FormSubmit. O destino mora em variável de
 * ambiente, fora do código e do HTML; só chega ao navegador de quem envia.
 *   CONTATO_DESTINO  e-mail que recebe as mensagens, ou o código que o
 *                    FormSubmit fornece depois da ativação (esconde o e-mail)
 */
const abrirEnvio = createServerFn({ method: 'POST' })
  .validator((dados: unknown) => contatoMensagemSchema.parse(dados))
  .handler(async ({ data }) => {
    // Robô preencheu a armadilha: responde como sucesso e não envia nada.
    if (data.site) return { ok: true as const, destino: null }

    const destino = process.env.CONTATO_DESTINO
    if (!destino) {
      console.error('[contato] falta a variável CONTATO_DESTINO')
      return { ok: false as const, destino: null }
    }
    return { ok: true as const, destino }
  })

const acordar = createServerFn({ method: 'GET' }).handler(async () => ({
  ok: true as const,
}))

/**
 * Acorda o servidor assim que a pessoa começa a preencher o formulário. Na
 * Vercel a primeira chamada depois de um tempo parado demora mais; feita
 * aqui, essa espera não cai em cima do clique em "enviar".
 */
export function aquecerContato() {
  acordar().catch(() => {
    // Não acordou? O envio segue normal, só sem o adiantamento.
  })
}

/**
 * Manda a mensagem de contato por e-mail pelo FormSubmit, o mesmo caminho do
 * KARMIKA e da Tagged. O envio sai do navegador: o FormSubmit recusa (403)
 * chamadas feitas de servidor. Devolve true quando a mensagem foi aceita.
 * Na primeira mensagem de um site novo, o FormSubmit manda um e-mail pedindo
 * para ativar o formulário: é só clicar em "Activate".
 */
export async function enviarContato(dados: ContatoMensagem) {
  const envio = await abrirEnvio({ data: dados })
  if (!envio.ok) return false
  if (!envio.destino) return true

  const resposta = await fetch(
    `https://formsubmit.co/ajax/${encodeURIComponent(envio.destino)}`,
    {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `T.I.Sunami contato${dados.origem ? ` (${umaLinha(dados.origem)})` : ''}: ${umaLinha(dados.nome)}`,
        _template: 'table',
        _captcha: 'false',
        _replyto: dados.email,
        Origem: umaLinha(dados.origem) || 'Site',
        Nome: umaLinha(dados.nome),
        'E-mail': dados.email,
        Empresa: umaLinha(dados.empresa) || '-',
        Interesse: dados.interesse.map(umaLinha).join(', ') || '-',
        Mensagem: dados.mensagem,
      }),
    },
  )
  const corpo = await resposta.json().catch(() => ({}))
  return resposta.ok && String(corpo.success) !== 'false'
}
