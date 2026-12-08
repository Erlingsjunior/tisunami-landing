import { useEffect, useState } from 'react'
import type {
  Humor,
  Personagem,
} from '@/components/RostoAnimado/RostoAnimado.types'
import { BOTAI_API } from '@/services/botai'

// Os vídeos ficam no motor (src/web/avatares), os mesmos do chat.
const VIDEOS: Record<Personagem, Record<Humor | 'parado', string[]>> = {
  dave: {
    oi: ['dave-oi', 'dave-aceno'],
    feliz: ['dave-sorrisao', 'dave-sorriso', 'dave-rindo'],
    explicando: ['dave-explicando', 'dave-falando', 'dave-explica-curto'],
    pensando: ['dave-pensando', 'dave-pensativo'],
    escrevendo: ['dave-escrevendo', 'dave-digitando', 'dave-anotando'],
    parado: ['dave-sorriso', 'dave-piscadinha', 'dave-ideia'],
  },
  marina: {
    oi: ['marina-oi', 'marina-aceno'],
    feliz: ['marina-feliz', 'marina-sorriso', 'marina-risadinha'],
    explicando: ['marina-explicando', 'marina-gesto'],
    pensando: ['marina-pensando', 'marina-pensativa'],
    escrevendo: ['marina-escrevendo', 'marina-digitando'],
    parado: ['marina-sorriso', 'marina-piscadinha', 'marina-curiosa'],
  },
}

const sorteia = (lista: string[]) =>
  lista[Math.floor(Math.random() * lista.length)] ?? lista[0]
const endereco = (nome: string) => `${BOTAI_API}/avatares/${nome}.mp4`

/**
 * Qual vídeo o rosto mostra: o do humor da vez; quando acaba, um gesto calmo
 * de "parado". Pensando e escrevendo repetem enquanto durar.
 */
export function useRostoAnimado(personagem: Personagem, humor: Humor) {
  const [video, setVideo] = useState(() =>
    endereco(VIDEOS[personagem][humor][0]),
  )
  const [parado, setParado] = useState(false)

  useEffect(() => {
    setParado(false)
    setVideo(endereco(sorteia(VIDEOS[personagem][humor])))
  }, [personagem, humor])

  const repete = !parado && (humor === 'pensando' || humor === 'escrevendo')

  return {
    video,
    foto: `${BOTAI_API}/avatares/${personagem}.jpg`,
    repete,
    aoAcabar: () => {
      setParado(true)
      setVideo(endereco(sorteia(VIDEOS[personagem].parado)))
    },
  }
}
