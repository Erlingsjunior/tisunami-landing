import { createFileRoute } from '@tanstack/react-router'
import { loginConteudo } from '@/content/login'
import { LoginTemplate } from '@/templates/LoginTemplate/LoginTemplate'

// A rota só roteia: entrega os dados ao template e renderiza.
// A área do time fica fora dos buscadores.
export const Route = createFileRoute('/login')({
  head: () => ({
    meta: [
      { title: loginConteudo.seo.titulo },
      { name: 'description', content: loginConteudo.seo.descricao },
      { name: 'robots', content: 'noindex' },
    ],
  }),
  component: Pagina,
})

function Pagina() {
  return <LoginTemplate {...loginConteudo} />
}
