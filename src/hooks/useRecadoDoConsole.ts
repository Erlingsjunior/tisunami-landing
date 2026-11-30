import { useEffect } from 'react'

const TITULO =
  'font: 900 28px/1.1 system-ui, sans-serif; color: #2ff0de; text-shadow: 0 0 18px rgb(47 240 222 / 0.6); padding: 8px 0'
const TEXTO = 'font: 500 14px/1.6 system-ui, sans-serif; color: #a3bcc6'

let jaDeuORecado = false

/**
 * Recado para quem abre o inspecionar do navegador e olha o console.
 * Não dá para saber quando alguém abre as ferramentas: o recado é escrito
 * uma vez ao carregar o site e fica lá esperando o curioso.
 */
export function useRecadoDoConsole() {
  useEffect(() => {
    if (jaDeuORecado) return
    jaDeuORecado = true
    console.log('%cT.I.Sunami quer saber:', TITULO)
    console.log(
      '%cO que você tá bisbilhotando aqui?\nGosta de programar? É bom?\nEnvia o currículo pra gente: tisunami.com/#contato',
      TEXTO,
    )
  }, [])
}
