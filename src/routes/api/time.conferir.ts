import { createFileRoute } from '@tanstack/react-router'

// O motor do BotAí pergunta aqui se o passe de quem entrou no /login vale.
// Responde só o código e o nome; nada de segredo sai do site.
export const Route = createFileRoute('/api/time/conferir')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { lerArmazem } = await import('@/services/armazem.servidor')
        const { pessoaDoPasse } = await import('@/services/time.servidor')
        let passe: unknown = null
        try {
          passe = ((await request.json()) as { passe?: unknown })?.passe
        } catch {
          passe = null
        }
        const armazem = await lerArmazem()
        const pessoa = pessoaDoPasse(
          armazem,
          typeof passe === 'string' ? passe : null,
          'motor',
        )
        const cabecalhos = { 'cache-control': 'no-store' }
        if (!pessoa)
          return Response.json(
            { ok: false },
            { status: 401, headers: cabecalhos },
          )
        return Response.json(
          { ok: true, id: pessoa.codigo, nome: pessoa.nome },
          { headers: cabecalhos },
        )
      },
    },
  },
})
