import { useRostoAnimado } from '@/hooks/useRostoAnimado'
import { rostoAnimadoStyles as s } from './RostoAnimado.styles'
import type { RostoAnimadoProps } from './RostoAnimado.types'

// Só JSX: o rosto animado do agente (os mesmos vídeos do chat do motor).
export function RostoAnimado(dados: RostoAnimadoProps) {
  const rosto = useRostoAnimado(dados.personagem, dados.humor)
  return (
    <span className={s.raiz} role="img" aria-label={dados.nome}>
      <video
        key={rosto.video}
        className={s.video}
        src={rosto.video}
        poster={rosto.foto}
        autoPlay
        muted
        playsInline
        loop={rosto.repete}
        onEnded={rosto.aoAcabar}
        tabIndex={-1}
      />
    </span>
  )
}
