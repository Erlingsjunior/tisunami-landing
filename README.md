# T.I.Sunami

**Uma onda esmagadora de soluções tecnológicas.**

Este é o site da T.I.Sunami, consultoria de T.I. **IA first**: time pequeno, extremamente veloz, que constrói software web e mobile, games, chatbots, design systems e conduz transformação digital.

O site é o nosso cartão de entrada, então ele mesmo é a demonstração: a home abre com um mar calmo em WebGL e, conforme a pessoa rola (ou clica em "Sentir a onda"), uma onda gigante nasce no horizonte, cresce e quebra sobre quem está olhando.

Endereço: [tisunami.com](https://www.tisunami.com)

## O que tem na home

| Seção | O que acontece |
| --- | --- |
| **Hero** | Mar e lua em Three.js. O scroll comanda a cena: o título entra, sai, a onda vem e quebra. |
| **Números** | Baralho de cartões que gira sozinho: saída rápida, entrada elástica, arrasto e inclinação. |
| **O que fazemos** | Corrente infinita de serviços. O painel em destaque fica grande; os outros boiam em volta. |
| **Feito em casa** | Tela dividida com nossos produtos, KARMIKA e Tagged, separados por uma queda d'água. |
| **IA first** | Esteira IA → especialista → produção, com cadeados que destravam quando a corrente chega. |
| **Contato** | Formulário curto, validado com Zod no navegador e no servidor, que chega por e-mail. |

## Stack

- **TanStack Start** (React 19 + Vite), com a home pré-renderizada no build
- **Tailwind CSS v4** com os tokens da marca em `src/styles.css`
- **GSAP + ScrollTrigger** para a coreografia e **Lenis** para o scroll suave
- **Three.js** para o oceano (shaders próprios em `src/lib/oceano`)
- **Zod** como fonte única de verdade dos dados e **Zustand** para estado de interface
- **Storybook** para os componentes, **Plop** para gerá-los, **Biome** para lint e formatação
- **shadcn** usado de forma seletiva (`src/components/ui`)
- Deploy na **Vercel**

## Rodando

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm storybook    # http://localhost:6006
```

Antes de subir qualquer coisa:

```bash
pnpm check        # Biome: lint e formatação
pnpm typecheck    # TypeScript
pnpm build        # build de produção com pré-render
```

## Arquitetura

A regra é simples: **a rota só roteia, o template monta a tela, o hook pensa e o componente desenha.**

```
src/
  routes/       rotas (TanStack Router, baseado em arquivos); nada de lógica aqui
  content/      conteúdo de cada tela, validado por Zod no build
  templates/    recebe os dados, monta a página e entrega para a rota
  components/   um componente por pasta
  hooks/        toda a lógica: estado, efeitos e animações
  services/     funções de servidor (envio do formulário de contato)
  store/        estado de interface compartilhado (Zustand)
  utils/        regras puras, sem React
  lib/          integrações: GSAP, scroll suave, oceano em WebGL
```

Cada componente tem os mesmos arquivos:

```
Componente/
  Componente.schema.ts    contrato dos dados (Zod)
  Componente.types.ts     tipos derivados do schema
  Componente.styles.ts    classes (Tailwind + cva); nada de estilo inline
  Componente.tsx          só JSX
  Componente.stories.tsx  história no Storybook
```

Para criar um novo já nesse formato:

```bash
pnpm component NomeDoComponente
pnpm template NomeDoTemplate
pnpm page nome-da-pagina
```

## Conteúdo

Todo texto do site mora em `src/content/home.ts`. O arquivo passa pelo schema do template ao ser carregado, então dado faltando ou errado quebra o build antes de ir ao ar.

## Formulário de contato

O servidor valida a mensagem e barra robôs (`src/services/enviarContato.ts`); o envio em si sai do navegador para o FormSubmit, que recusa chamadas feitas de servidor. O destino fica em variável de ambiente, fora do código e do HTML, e só chega ao navegador de quem envia. Para esconder o e-mail por completo, troque o valor pelo código que o FormSubmit fornece depois da ativação. Copie `.env.example` para `.env` e preencha:

| Variável | Para quê |
| --- | --- |
| `CONTATO_DESTINO` | E-mail que recebe as mensagens (via FormSubmit), ou o código do FormSubmit que o substitui |
| `SITE_URL` | Opcional: endereço público do site |

Na primeira mensagem de um endereço novo, o FormSubmit manda um e-mail pedindo para ativar o formulário.

## Movimento e acessibilidade

Com "reduzir movimento" ligado no sistema, o site desliga o scroll suave, as animações de entrada e os carrosséis, e entrega o mesmo conteúdo em páginas comuns. Os componentes interativos funcionam por teclado.

## Deploy

Cada push na `master` gera um deploy na Vercel. As variáveis de ambiente acima precisam estar cadastradas no projeto.
