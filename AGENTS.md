# Juba Pro

Site institucional e comercial de gestão para pet shops, banho e tosa, hotel e daycare. O objetivo é apresentar o produto, demonstrar recursos e direcionar interessados ao contato comercial.

## Direção visual
- Conferir `referencias/JubaPro Referencia.png` antes de alterar interfaces. Preservar o original fora de public. Os primeiros dois quadros são estados de carregamento. A home reúne apresentação, diferenciais, recursos com demonstração e plano.
- Usar Inter e os tokens de src/styles/global.css. Ciano #00D0DE, fundos #16161A e #222225, branco #FFFFFF e papel #FAF5F1. Substituir o verde da imagem por ciano. Não usar roxo ou templates.
- Um único plano Full Access, preço provisório R$ 250,90/mês. Não inventar preços, promessas, métricas, avaliações ou funcionalidades.

## Engenharia
- Next.js App Router, React, TypeScript estrito, Tailwind CSS e ESLint. npm e package-lock.json para versões reproduzíveis.
- src/app organiza rotas e metadados. Futuras páginas sobre e contato podem usar src/app/(institucional)/sobre e contato, compartilhando o layout raiz. Não criar destinos vazios.
- Separar layout, sections, ui e three em src/components. Usar src/hooks para comportamento compartilhado e src/lib para configuração e futuras integrações. Servir apenas ativos de produção em public/images, icons e models.
- Preferir Server Components, HTML semântico, foco visível, teclado, contraste e imagens dimensionadas com next/image. Testar smartphone, tablet e desktop.
- Three.js via React Three Fiber e Drei, GSAP com ScrollTrigger. Carregar sob demanda no cliente, limitar DPR, limpar timelines e respeitar prefers-reduced-motion. Nunca bloquear conteúdo por WebGL ou carregamento.
- Sem backend, banco, autenticação, dashboard, pagamentos ou funcionalidades internas do SaaS. Não incluir segredos em variáveis públicas.

## Manutenção por pessoas e agentes
Ler estas regras e o pedido atual antes de editar. Conferir o estado do Git, preservar trabalho existente, limitar o diff ao escopo e registrar decisões e pendências. Não substituir ativos oficiais por conteúdo inventado. Atualizar README e lockfile quando necessário. Executar npm run typecheck, npm run lint e npm run build. Informar qualquer validação pendente.


<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
