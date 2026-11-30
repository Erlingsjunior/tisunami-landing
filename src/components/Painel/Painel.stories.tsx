import type { Meta, StoryObj } from '@storybook/react-vite'
import { painelConteudo } from '@/content/painel'
import { Painel } from './Painel'

const meta = {
  title: 'Componentes/Painel',
  component: Painel,
  args: {
    ...painelConteudo.painel,
    fase: 'dentro',
    nome: 'Erling',
    equipe: [
      {
        codigo: 'MMGV26',
        nome: 'Marcelo Mokrejs',
        cargo: 'Novos negócios · Growth Vendas',
        telefone: null,
        href: '/cartao/mmgv26',
        confirmando: false,
      },
    ],
    codigoNovo: null,
    campos: {},
    senhaErrada: false,
    falhou: false,
    ocupado: false,
    aoPrimeiroAcesso: () => {},
    aoEntrar: () => {},
    aoCadastrar: () => {},
    aoRemover: () => () => {},
  },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Painel>

export default meta
type Story = StoryObj<typeof meta>

export const Dentro: Story = {}
export const CodigoCriado: Story = { args: { codigoNovo: 'MMGV26' } }
export const PrimeiroAcesso: Story = { args: { fase: 'primeiro' } }
export const Login: Story = { args: { fase: 'login' } }
export const SenhaErrada: Story = {
  args: { fase: 'login', senhaErrada: true },
}
