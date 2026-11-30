import type { Preview } from '@storybook/react-vite'
import { Provedores } from '../src/lib/provedores'
import '../src/styles.css'

const preview: Preview = {
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <Provedores>
        <Story />
      </Provedores>
    ),
  ],
}

export default preview
