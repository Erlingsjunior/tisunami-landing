import { randomBytes } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { z } from 'zod'

/**
 * Só roda no servidor. O que o painel guarda: quem administra (a senha só
 * como hash), o segredo que assina a sessão e o cadastro do time.
 * No ar, fica num arquivo privado do Vercel Blob (BLOB_READ_WRITE_TOKEN).
 * Na máquina de quem desenvolve, sem esse token, fica em .dados/painel.json.
 */
const pessoaSchema = z.object({
  codigo: z.string(),
  nome: z.string(),
  funcao: z.string(),
  time: z.string().nullable(),
  telefone: z.string().nullable(),
})
const armazemSchema = z.object({
  admin: z
    .object({ nome: z.string(), sal: z.string(), hash: z.string() })
    .nullable(),
  segredo: z.string(),
  equipe: z.array(pessoaSchema),
})

export type PessoaDoTime = z.infer<typeof pessoaSchema>
export type Armazem = z.infer<typeof armazemSchema>

const ARQUIVO = 'painel.json'
const LOCAL = `.dados/${ARQUIVO}`

// Quem já estava cadastrado antes de o painel existir.
const inicial = (): Armazem => ({
  admin: null,
  segredo: randomBytes(32).toString('hex'),
  equipe: [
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
  ],
})

const noBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN)

async function lerTexto(): Promise<string | null> {
  if (noBlob()) {
    const { get } = await import('@vercel/blob')
    const achado = await get(ARQUIVO, { access: 'private', useCache: false })
    if (!achado || achado.statusCode !== 200) return null
    return new Response(achado.stream).text()
  }
  try {
    return await readFile(LOCAL, 'utf8')
  } catch {
    return null
  }
}

/** Grava o armazém inteiro. */
export async function gravarArmazem(armazem: Armazem) {
  const texto = JSON.stringify(armazem, null, 2)
  if (noBlob()) {
    const { put } = await import('@vercel/blob')
    await put(ARQUIVO, texto, {
      access: 'private',
      allowOverwrite: true,
      contentType: 'application/json',
    })
    return
  }
  await mkdir('.dados', { recursive: true })
  await writeFile(LOCAL, texto, 'utf8')
}

/** Lê o armazém. Na primeira vez ele ainda não existe: nasce com o cadastro inicial. */
export async function lerArmazem(): Promise<Armazem> {
  const texto = await lerTexto()
  if (texto) return armazemSchema.parse(JSON.parse(texto))
  const novo = inicial()
  await gravarArmazem(novo)
  return novo
}
