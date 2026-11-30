import { useNavigate } from '@tanstack/react-router'
import { type MouseEvent, useEffect, useRef, useState } from 'react'
import type { CartaoDeVisitaProps } from '@/components/CartaoDeVisita/CartaoDeVisita.types'
import { gsap } from '@/lib/gsap'
import { prefereMenosMovimento } from '@/utils/movimento'
import { desenharQr } from '@/utils/qr'
import { montarVcard, nomeDeArquivo } from '@/utils/vcard'

// Quanto o cartão inclina, em graus, quando o ponteiro chega na borda da tela.
const INCLINACAO_MAXIMA = 11
// Fração do caminho que a inclinação anda a cada quadro: dá o peso do cartão.
const PESO = 0.085

/**
 * Toda a lógica do cartão de visita: virar, inclinar seguindo o ponteiro,
 * salvar o contato na agenda e sair para o site com a onda subindo.
 */
export function useCartaoDeVisita({
  nome,
  cargo,
  empresa,
  vcard,
  codigo,
  destino,
  aoVirar,
}: CartaoDeVisitaProps) {
  // O QR code é desenhado aqui, a partir do endereço do cartão.
  const qr = desenharQr(codigo.conteudo)
  const palcoRef = useRef<HTMLDivElement>(null)
  const [virado, setVirado] = useState(false)
  const [saindo, setSaindo] = useState(false)
  const navegar = useNavigate()

  // O cartão acompanha o ponteiro com atraso, como algo que boia. Só com
  // mouse e só para quem aceita movimento.
  useEffect(() => {
    const palco = palcoRef.current
    if (!palco || prefereMenosMovimento()) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    const alvo = { x: 0, y: 0 }
    const atual = { x: 0, y: 0 }
    const aoMover = (evento: PointerEvent) => {
      alvo.x = (evento.clientX / window.innerWidth - 0.5) * 2
      alvo.y = (evento.clientY / window.innerHeight - 0.5) * 2
    }
    const aoSair = () => {
      alvo.x = 0
      alvo.y = 0
    }
    const aCadaQuadro = () => {
      atual.x += (alvo.x - atual.x) * PESO
      atual.y += (alvo.y - atual.y) * PESO
      palco.style.setProperty(
        '--inclina-y',
        (atual.x * INCLINACAO_MAXIMA).toFixed(2),
      )
      palco.style.setProperty(
        '--inclina-x',
        (-atual.y * INCLINACAO_MAXIMA).toFixed(2),
      )
      palco.style.setProperty(
        '--brilho-x',
        `${(50 + atual.x * 42).toFixed(1)}%`,
      )
      palco.style.setProperty(
        '--brilho-y',
        `${(50 + atual.y * 42).toFixed(1)}%`,
      )
    }

    window.addEventListener('pointermove', aoMover)
    document.documentElement.addEventListener('pointerleave', aoSair)
    gsap.ticker.add(aCadaQuadro)
    return () => {
      window.removeEventListener('pointermove', aoMover)
      document.documentElement.removeEventListener('pointerleave', aoSair)
      gsap.ticker.remove(aCadaQuadro)
    }
  }, [])

  const virar = () => {
    setVirado((estava) => !estava)
    aoVirar?.()
  }

  // O cartão inteiro vira com um clique ou toque. Os botões de virar não têm
  // clique próprio: o deles sobe até aqui. Links e ações do verso, marcados
  // com data-nao-vira, fazem só o próprio trabalho.
  const aoClicarNoCartao = (evento: MouseEvent<HTMLElement>) => {
    if ((evento.target as Element).closest('[data-nao-vira]')) return
    virar()
  }

  // Baixa um .vcf: o celular abre direto na agenda, já com os campos preenchidos.
  const salvarContato = () => {
    const texto = montarVcard({ nome, cargo, empresa, ...vcard })
    const endereco = URL.createObjectURL(
      new Blob([texto], { type: 'text/vcard;charset=utf-8' }),
    )
    const atalho = document.createElement('a')
    atalho.href = endereco
    atalho.download = `${nomeDeArquivo(nome)}.vcf`
    atalho.click()
    URL.revokeObjectURL(endereco)
  }

  const irParaOSite = () => navegar({ href: destino })

  // Entrar no site: a onda sobe e cobre a tela; quando termina, troca de página.
  // Com tecla modificadora (abrir em nova aba) o link segue o caminho normal.
  const entrarNoSite = (evento: MouseEvent<HTMLAnchorElement>) => {
    if (
      evento.metaKey ||
      evento.ctrlKey ||
      evento.shiftKey ||
      evento.button !== 0
    )
      return
    evento.preventDefault()
    if (prefereMenosMovimento()) {
      irParaOSite()
      return
    }
    setSaindo(true)
  }

  const aoCobrirATela = () => {
    if (saindo) irParaOSite()
  }

  return {
    palcoRef,
    virado,
    saindo,
    qr,
    // Nome comprido ganha letra menor para caber no cartão.
    nomeLongo: nome.length > 22,
    aoClicarNoCartao,
    salvarContato,
    entrarNoSite,
    aoCobrirATela,
  }
}
