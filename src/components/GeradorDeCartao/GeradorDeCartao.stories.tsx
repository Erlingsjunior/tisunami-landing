import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  cargosDaEquipe,
  cartaoDaEquipeConteudo,
  timesDaEquipe,
} from '@/content/cartaoDaEquipe'
import { GeradorDeCartao } from './GeradorDeCartao'

const meta = {
  title: 'Componentes/GeradorDeCartao',
  component: GeradorDeCartao,
  args: {
    ...cartaoDaEquipeConteudo.gerador,
    cargos: [...cargosDaEquipe],
    times: [...timesDaEquipe],
    fase: 'formulario',
    inicial: {},
    erros: {},
    codigoErrado: false,
    falhou: false,
    ocupado: false,
    temCartao: false,
    aoEntrar: () => {},
    aoGerar: () => {},
    aoMudar: () => {},
    aoVoltar: () => {},
  },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof GeradorDeCartao>

export default meta
type Story = StoryObj<typeof meta>

export const Formulario: Story = {}

export const ComErros: Story = {
  args: {
    erros: {
      nome: cartaoDaEquipeConteudo.gerador.formulario.erros.nomeCurto,
      telefone:
        cartaoDaEquipeConteudo.gerador.formulario.erros.telefoneInvalido,
    },
  },
}

export const Portao: Story = { args: { fase: 'portao' } }

export const CodigoErrado: Story = {
  args: { fase: 'portao', codigoErrado: true },
}

export const Inativo: Story = { args: { fase: 'inativo' } }
