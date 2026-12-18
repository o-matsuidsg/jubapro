# Juba Pro

## GitHub Pages

O workflow `.github/workflows/pages.yml` publica a pasta `out` a cada push na `main`.
Em Settings → Pages, mantenha a origem como GitHub Actions. Com `GITHUB_PAGES=true`,
`npm run build` exporta o site para o caminho `/jubapro/`. O desenvolvimento local continua em `/`.
Para ativar os links em produção, defina as variáveis públicas descritas abaixo nas variáveis do repositório e execute novamente o workflow.

Website institucional em português. Requer Node 24, npm 11 e Git.

## Desenvolvimento

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Abra http://127.0.0.1:3000/. O Header fixo mede sua altura e usa os identificadores das seções para rolar e transferir o foco sem mudar a URL. Sem JavaScript, os links funcionam como âncoras nativas. Ao atualizar o documento, a página inicia no topo. BrandIntro usa uma timeline GSAP de 3 s apenas na abertura do documento. Com movimento reduzido, a abertura é omitida e a navegação é instantânea.

## Página institucional

[Sobre](http://127.0.0.1:3000/#sobre) vem após Planos e mantém as entradas com GSAP e ScrollTrigger. O endereço anterior /sobre redireciona para /#sobre e #plano continua disponível para links antigos. O menu Contato leva à seção #contato antes do rodapé.

## Transições de rolagem

MaskReveal usa os vetores da abertura e da passagem de Planos para Sobre com scrub. ScrollReveals inicia entradas de opacidade e deslocamento que terminam mesmo se a rolagem parar. Use data-enter para um elemento, "items" para filhos independentes, "sequence" para uma sequência e "row" para uma sequência com gatilhos individuais quando empilhada. Ambos respeitam movimento reduzido. O loading e o rodapé são independentes.

## Configuração opcional

Crie .env.local na raiz e reinicie o servidor. Use apenas endereços públicos aprovados.

- NEXT_PUBLIC_WHATSAPP_URL é compartilhada pelo Header, plano e Contato. Use https://wa.me/ seguido do número oficial com DDI e DDD, apenas dígitos. Contato também aceita links HTTPS de api.whatsapp.com/send ou web.whatsapp.com/send com parâmetro phone. O botão da seção fica desativado sem uma URL compatível. A mensagem é pré-preenchida para revisão pelo visitante.
- NEXT_PUBLIC_LOGIN_URL define Entrar.
- NEXT_PUBLIC_BISCUIT_GLB pode apontar para /models/biscoito.glb após colocar o arquivo centralizado e dimensionado em public/models.

Sem URLs os respectivos controles ficam indisponíveis. A demonstração comercial aguarda material oficial. Em desenvolvimento, abra http://127.0.0.1:3000/?preview=3d#recursos e role para testar o cilindro provisório ou GLB. Com movimento reduzido a cena não é carregada.

## Validação e produção

```sh
npm run typecheck
npm run lint
npm run build
npm start
```

O projeto usa Inter local. Os arquivos de public/images e public/icons são cópias preparadas a partir de referencias. As formas, marcas e ícones mantêm os vetores originais, sem os fundos dos frames. Os grupos 4, 5 e 6 correspondem a WhatsApp, calendário e camadas. O escudo foi isolado da referência rasterizada. O script export-art.cjs é legado e gera apenas os recortes da etapa inicial.

Veja AGENTS.md para organização, restrições de produto e manutenção.
