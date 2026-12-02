# BotAí dentro da T.I.Sunami — passagem de contexto

> Documento para o chat que cuida do site **tisunami.com**. Explica o que mudou na página, por quê, como funciona por dentro e em que pé está o projeto.
> Escrito em 01/12/2026. Branch: `botai` (ainda **não** foi para a `main`, então nada disso está no ar).

---

## 1. Em uma frase

A T.I.Sunami ganhou o seu primeiro **produto de IA próprio dentro do site**: o **BotAí**, um criador de assistentes de WhatsApp para pequenos negócios. O site passou a **mostrar** o produto (seção "Feito em casa" + página `/botai`) e a **usar** o produto (o chat de atendimento do site é feito com ele).

---

## 2. A visão do Erling (contexto de negócio)

- A T.I.Sunami quer **criar produtos de IA rápido e em quantidade** para empresas usarem. O BotAí é o primeiro.
- **KARMIKA** (game) e **Tagged** (rede social) são produtos da T.I.Sunami que **levam para fora** (sites próprios).
- O **BotAí** é um **subproduto da T.I.Sunami**: mora **dentro** do site (`/botai`) e é usado pelo próprio site no atendimento. A ideia: o atendimento é tão bom que leva o visitante a conhecer o produto.
- "BotAí" é **nome de trabalho**. O Erling ainda pode trocar; está concentrado em `src/content/botai.ts` e `src/content/chat.ts`.

---

## 3. O que mudou no site (3 commits na branch `botai`)

### Commit 1 — `feat(feito-em-casa): roda de produtos com 3 fatias e animação de água`
A seção **"Feito em casa"** deixou de ser a tela dividida em duas metades (KARMIKA | Tagged) e virou uma **roda em SVG com 3 fatias**: BotAí, KARMIKA e Tagged.

| Interação | O que acontece |
|---|---|
| Mouse/foco numa fatia | ela **salta para fora** com balanço elástico (GSAP `elastic.out`), a borda **ondula** com filtro de água (`feTurbulence` + `feDisplacementMap`) que dá um "respingo" e assenta, e **3 ondas concêntricas** saem do miolo. As outras recuam e escurecem. |
| Painel ao lado | mostra o produto em destaque (tipo, nome, frase, descrição, etiquetas, botão). |
| Sempre | dois **anéis de água** giram em sentidos opostos e **fios d'água** correm nas divisas (CSS). |
| Toque (celular) | 1º toque escolhe a fatia, 2º abre o produto. |
| `prefers-reduced-motion` | troca sem animação. |
| Clique | BotAí → `/botai` (navegação interna). KARMIKA/Tagged → site próprio em nova aba. |

Arquivos: `src/utils/roda.ts` (geometria pura), `src/hooks/useProjetos.ts` (GSAP e interação), `src/components/Projetos/*` (schema agora com **3 itens**, tema `onda` e `link.externo`), `src/styles.css` (`.roda-gira`, `.roda-gira-reversa`, `.fio-dagua`), `src/content/home.ts` (bloco `projetos`).

### Commit 2 — `feat(botai): página /botai com o Dave ao vivo`
Página nova `/botai` (rota `src/routes/botai.tsx` → `BotaiTemplate` → conteúdo `src/content/botai.ts`).

Seções: **abertura** (`ProdutoHero`) · **como funciona** (`ProdutoSecao` em passos) · **criar ao vivo** (`CriadorDeAssistente`) · **o que faz** (`ProdutoSecao` em grade) · **planos** (`ProdutoPlanos`) · **dúvidas** (`ProdutoPerguntas`, `<details>` nativo).

O **criador ao vivo** conversa com o motor real do BotAí:
1. formulário (empresa, dificuldades, WhatsApp);
2. **conversa com o Dave** (o meta-bot que entrevista o dono), com barra de progresso;
3. **planilha**: baixar o modelo CSV do ramo, preencher, enviar; o Dave revisa linha a linha;
4. **test-drive**: o dono conversa com o próprio bot e clica "Aprovar";
5. **ativo**: botão "Pagar com PIX" em **modo teste** (simulado, nada é cobrado).

Ligação: `src/services/botai.ts` lê `VITE_BOTAI_API_URL`. Se o motor não responder, a página mostra **"A demonstração ao vivo está desligada agora"** e leva ao contato, sem quebrar.

### Commit 3 — `feat(atendimento): chat flutuante da T.I.Sunami feito com o BotAí`
Balão no canto direito, em **todas as páginas** (montado em `src/routes/__root.tsx`). Abre o chat da **"Marina"**, atendente da T.I.Sunami:
- explica serviços, **não inventa preço** (oferece conversa de diagnóstico gratuita), leva quem quer chatbot ao `/botai`;
- saudação local (não gasta IA); sessão anônima por navegador (`localStorage`);
- motor fora do ar → aviso educado apontando para o formulário de contato;
- assinatura "Atendimento feito com o BotAí · conheça" → `/botai`.
- As devtools do TanStack (só em desenvolvimento) foram para o **canto esquerdo**.

Validação feita: `pnpm build` (pré-renderiza `/` e `/botai`), `pnpm typecheck` e `biome check` limpos. Testado no navegador: roda com hover, Dave respondendo ao vivo, chat da Marina respondendo "O valor depende do escopo do projeto. O primeiro passo é uma conversa de diagnóstico gratuita...".

**Fora dos commits de propósito:** havia uma alteração pendente do Erling em `src/components/Hero/Hero.styles.ts`. Ela continua não commitada, do jeito que estava.

---

## 4. Arquitetura geral (dois repositórios)

```
tisunami.com (este repo, Vercel)                 Motor do BotAí (repo Bot.AI, PC do Erling)
───────────────────────────────                  ──────────────────────────────────────────
/            roda "Feito em casa"                 Node 22 + Fastify, porta 3001
/botai       página do produto + Dave ao vivo ──► /api/onboarding/*  (Dave)
todas        chat flutuante da Marina ──────────► /api/web-chat      (atendimento web)
                                                   /api/modelos/*     (planilhas CSV)
                                                   LLM local: LM Studio + Gemma 4 26B-A4B
                                                   WhatsApp: Evolution API (etapa futura)
```

- O site é **só a tela**. Prompts, regras, chaves e dados ficam no motor (regra de **código fechado**).
- Repositório do motor: https://github.com/Erlingsjunior/Bot.AI (regras completas em `BOTAI_REGRAS_DO_PROJETO.md`).
- Config da atendente do site: `src/config/clients/tisunami.json` no motor (nome "Marina", FAQ, serviços, planos do BotAí). Para mudar o que a Marina sabe, edita-se esse arquivo, não o site.

---

## 5. Em que pé está o projeto BotAí

| Etapa | Situação |
|---|---|
| 1. Fundação (banco, agenda, testes) | ✅ |
| 2. Core genérico + anti-alucinação + anti-abuso | ✅ benchmark 17/17 com a IA real |
| 3. Dave inteligente (ficha, perfis de ramo, planilha, resumo, teste interno, test-drive, cards de atendimento humano, lead Premium) | ✅ simulação com 3 donos fictícios: todos chegaram ao test-drive |
| Site: roda, `/botai`, chat da Marina | ✅ na branch `botai` |
| 4. WhatsApp real (Evolution, número por negócio, código de pareamento) | ⏳ próxima |
| 5. Cobrança (PIX; hoje simulado) | ⏳ |
| 6. No ar 24/7 (motor acessível de fora: túnel grátis) | ⏳ |

Números: **93 testes** no motor; LLM local escolhido por benchmark (Gemma 4 26B-A4B, raciocínio desligado, ~1,6 s por resposta).

### Regras que o site precisa respeitar
- **Nada de prometer o que não existe.** Ex.: áudio, Google Agenda pelo Dave e conexão automática do WhatsApp ainda não estão prontos e não aparecem na página.
- **Nenhuma chave no navegador.** Nada de `VITE_` com segredo. Chaves só em funções de servidor ou no motor.
- **Pagamento só por PIX.** Hoje simulado ("modo teste: nada é cobrado").
- **7 dias grátis, sem cartão, cancelar = não pagar.**
- Planos: Essencial R$ 120 · Profissional R$ 197 · Avançado R$ 397 · Premium sob medida.

---

## 6. Como rodar tudo localmente

1. LM Studio aberto, servidor ligado, modelo `google/gemma-4-26b-a4b-qat` carregado (contexto 8192).
2. Motor (repo Bot.AI): `node src/server.js` (porta 3001).
3. Site (este repo): `pnpm dev` (porta 3000), com `VITE_BOTAI_API_URL=http://localhost:3001` no `.env`.
4. Abrir http://localhost:3000/botai e o balão do chat.

---

## 7. Antes de ir para o ar (pendências deste PR)

1. **Endereço público do motor.** Na Vercel, `VITE_BOTAI_API_URL` precisa apontar para o motor acessível pela internet (ex.: Cloudflare Tunnel grátis apontando para o PC). Sem isso, o site no ar mostra "fora do ar" no chat e no `/botai` (o que é seguro, mas não demonstra o produto).
2. **CORS do motor** está aberto (`origin: true`). Antes de publicar, restringir a `https://www.tisunami.com`.
3. **Nome do produto**: confirmar "BotAí" ou trocar.
4. **Revisão visual em celular** da roda e da página `/botai`.

---

## 8. Próximos passos combinados

- **Interface privada do Kimi** (Moonshot `kimi-k3.1-pro`, pela API gratuita da NVIDIA) no site da T.I.Sunami: um assistente pessoal do Erling para criar produtos de IA rápido. A chave fica **só no servidor** (função de servidor do TanStack Start, variável `NVIDIA_API_KEY` na Vercel), com a página protegida por senha. Atenção: o endpoint gratuito da NVIDIA é para **prototipar**; para produção, ver os termos e os provedores pagos.
- Etapa 4 do BotAí: WhatsApp real.
- Pesquisa de novos produtos de IA para a vitrine da T.I.Sunami.

---

## 9. Texto do Pull Request (copiar e colar)

**Título:** BotAí na T.I.Sunami: roda de produtos, página /botai com o Dave ao vivo e chat de atendimento

**Descrição:**

> ### O que é
> O primeiro produto de IA próprio da T.I.Sunami entra no site, de dois jeitos: **mostrado** (roda do "Feito em casa" + página `/botai`) e **usado** (o chat de atendimento do site é feito com ele).
>
> ### Mudanças
> 1. **Feito em casa → roda de 3 fatias** (BotAí, KARMIKA, Tagged) com animação de água: a fatia salta, a borda ondula com respingo, ondas saem do centro; anéis e fios d'água sempre em movimento. Teclado, toque e `prefers-reduced-motion` tratados. KARMIKA/Tagged abrem o site próprio; BotAí navega para `/botai`.
> 2. **Página `/botai`**: abertura, como funciona, **criador ao vivo** (formulário → Dave → planilha → test-drive → aprovar → PIX simulado), recursos, planos e dúvidas.
> 3. **Chat flutuante da Marina** em todas as páginas, ligado ao motor do BotAí (`/api/web-chat`), com fallback educado quando o motor está fora do ar.
>
> ### Como testar
> - `pnpm dev` + motor do BotAí em `localhost:3001` + LM Studio com Gemma.
> - Home: passar o mouse nas fatias; clicar no BotAí.
> - `/botai`: preencher o formulário e conversar com o Dave; abrir o balão e perguntar "quanto custa um sistema?".
> - Com o motor desligado: o `/botai` e o chat devem mostrar o aviso de "fora do ar", sem erro.
>
> ### Checagens
> `pnpm build` ✅ · `pnpm typecheck` ✅ · `biome check` ✅
>
> ### Antes de publicar
> - [ ] `VITE_BOTAI_API_URL` na Vercel apontando para o motor público (túnel).
> - [ ] Restringir o CORS do motor ao domínio da T.I.Sunami.
> - [ ] Confirmar o nome "BotAí".
> - [ ] Revisão no celular.
>
> 🤖 Generated with [Claude Code](https://claude.com/claude-code)
