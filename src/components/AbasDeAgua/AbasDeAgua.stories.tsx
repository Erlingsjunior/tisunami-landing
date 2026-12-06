import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { AbasDeAgua } from './AbasDeAgua'
import type { AbasDeAguaProps } from './AbasDeAgua.types'

const abas = [
  { id: 'dave', titulo: 'Crie o seu assistente', apoio: 'Com o Dave' },
  {
    id: 'especialista',
    titulo: 'Especialista Microsoft 365',
    apoio: 'Teste grátis',
  },
]

// Clicar troca a aba: a história guarda qual está aberta, como a página faz.
function ComEstado(props: AbasDeAguaProps) {
  const [ativa, setAtiva] = useState(props.ativa)
  return <AbasDeAgua {...props} ativa={ativa} aoEscolher={setAtiva} />
}

const meta = {
  title: 'Componentes/AbasDeAgua',
  component: AbasDeAgua,
  args: {
    rotulo: 'O que você quer experimentar',
    abas,
    ativa: 'dave',
    aoEscolher: () => {},
  },
  render: (args) => <ComEstado {...args} />,
  decorators: [
    (Story) => (
      <div className="bg-abismo p-10">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AbasDeAgua>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}

export const TresAbas: Story = {
  args: {
    abas: [
      ...abas,
      { id: 'suite', titulo: 'Suíte de aplicativos', apoio: 'Em breve' },
    ],
  },
}
