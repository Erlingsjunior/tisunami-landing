import { type ChangeEvent, useState } from 'react'

export type CampoDaFicha = 'empresa' | 'whatsapp' | 'dificuldades'
/** vazio: nada a dizer; ok: elogio com ✓; confira: dica gentil. */
export type EstadoDoCampo = 'vazio' | 'ok' | 'confira'

const digitos = (texto: string) => texto.replace(/\D/g, '').length

/** Mesmas regras de useCriadorDeAssistente.iniciar, para o retorno bater. */
function avaliar(campo: CampoDaFicha, valor: string): boolean {
  const texto = valor.trim()
  if (campo === 'empresa') return texto.length >= 2
  if (campo === 'whatsapp') return digitos(texto) >= 10 && digitos(texto) <= 13
  return texto.length >= 12
}

/**
 * Acompanha a ficha "Crie o seu agora" enquanto a pessoa preenche: elogia o
 * campo certo na hora e só aponta o que falta depois que ela sai do campo
 * (nunca no meio da digitação). O nome da empresa alimenta a prévia ao lado.
 * O formulário continua sem estado próprio: quem envia é FormData.
 */
export function useFichaDoCriador() {
  const [valores, setValores] = useState<Record<CampoDaFicha, string>>({
    empresa: '',
    whatsapp: '',
    dificuldades: '',
  })
  const [saiu, setSaiu] = useState<Record<CampoDaFicha, boolean>>({
    empresa: false,
    whatsapp: false,
    dificuldades: false,
  })

  const aoMudar =
    (campo: CampoDaFicha) =>
    (evento: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValores((v) => ({ ...v, [campo]: evento.target.value }))

  const aoSair = (campo: CampoDaFicha) => () =>
    setSaiu((s) => (s[campo] ? s : { ...s, [campo]: true }))

  const estado = (campo: CampoDaFicha): EstadoDoCampo => {
    if (avaliar(campo, valores[campo])) return 'ok'
    // O campo do que atrapalha é opcional: nunca cobra nada.
    if (campo === 'dificuldades' || !saiu[campo]) return 'vazio'
    return 'confira'
  }

  return { empresa: valores.empresa.trim(), aoMudar, aoSair, estado }
}
