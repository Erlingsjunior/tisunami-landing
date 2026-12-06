import {
  BookOpenCheck,
  Boxes,
  ChartLine,
  CodeXml,
  GraduationCap,
  Handshake,
  Headset,
  LifeBuoy,
  Lightbulb,
  ListChecks,
  type LucideIcon,
  MessagesSquare,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Timer,
  Users,
  Wallet,
} from 'lucide-react'
import { z } from 'zod'

/**
 * Ícones que o conteúdo pode pedir pelo nome (lucide-react). O conteúdo diz
 * "rh" ou "treinamento"; o componente desenha o ícone certo.
 */
export const ICONES = {
  rh: Users,
  vendas: Handshake,
  financeiro: Wallet,
  ti: ServerCog,
  almoxarifado: Boxes,
  diretoria: ChartLine,
  conversa: MessagesSquare,
  passos: ListChecks,
  pessoa: Headset,
  treinamento: GraduationCap,
  consultoria: Lightbulb,
  suporte: LifeBuoy,
  software: CodeXml,
  tempo: Timer,
  copilot: Sparkles,
  guia: BookOpenCheck,
  seguranca: ShieldCheck,
} satisfies Record<string, LucideIcon>

export type NomeDoIcone = keyof typeof ICONES

export const iconeSchema = z.enum(
  Object.keys(ICONES) as [NomeDoIcone, ...NomeDoIcone[]],
)
