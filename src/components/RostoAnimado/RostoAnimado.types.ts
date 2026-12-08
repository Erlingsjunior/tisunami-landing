export type Personagem = 'dave' | 'marina'
export type Humor = 'oi' | 'feliz' | 'explicando' | 'pensando' | 'escrevendo'

export type RostoAnimadoProps = {
  personagem: Personagem
  humor: Humor
  /** texto para leitores de tela (ex.: "Dave") */
  nome: string
}
