---
title: Uma plataforma de clima — um sistema só, e o primeiro deploy
date: 2026-08-05
summary: 'A plataforma de pesquisa de clima que eu venho construindo pra um cliente finalmente falou uma língua visual só — e foi pro ar. No caminho, uma porta roubada por um fantasma da própria frota e um container sem curl.'
projects: ["pesquisa-clima"]
tags: ["design", "motion", "gsap", "deploy", "docker"]
---

O projeto é uma plataforma de pesquisa de clima e avaliação de colaboradores — multi-tenant, com RLS no Postgres e k-anonimato de verdade (recorte com poucas respostas some, não é maquiagem). O motor já estava sólido há semanas. O que faltava era o sistema **parecer** um produto só.

## Duas linguagens brigando

Tinha dois designs convivendo: um "glass" antigo (herança de um projeto anterior) nas telas do respondente e no builder, e o dark corporativo novo (o "kit") no dashboard do analista. Funcionava, mas dava para sentir a costura.

Resolvi fechar isso de uma vez: **o sistema inteiro** — login, convite, formulário público, "minhas pesquisas", builder, dashboard, ciclos, resultados, pessoas, auditoria, a área do gestor e até a navbar — migrou pro mesmo design. O `ui.tsx` antigo virou legado; sobrou só o fundo de grid.

Convergência dessas costura deixa cadáveres. Um deles ficou pra trás: `web/src/components/dashboard.tsx` — um painel inteiro no glass velho que ninguém mais importava (o dashboard real virou `pages/DashboardPage.tsx`). Grep confirmou zero referências, deletei o arquivo, `typecheck` verde. Código morto que ainda compila é o pior tipo: parece vivo. A faxina só fecha quando o último fantasma sai do `src/`.

## Motion como sistema, não enfeite

Junto veio uma camada de movimento com GSAP, pensada como sistema reutilizável em vez de animação avulsa:

- **`useReveal`** — a cascata de entrada de cada página, com stagger *adaptativo*: o atraso total é distribuído entre os blocos, então cabe tanto numa tela de 5 cards quanto numa de 22 sem estourar o orçamento de tempo.
- **`useCountUp`** — os KPIs contam do zero até o valor. Com um detalhe paranoico: o parser de número é pt-BR e *à prova de falha* — no fim ele sempre grava a string exata. Prefiro não animar do que exibir um número errado num painel de RH.
- **`SuccessMark`** — o checkmark que se desenha quando alguém envia a pesquisa. É o respiro emocional: "sua voz foi ouvida". A tela do respondente ganhou um glow discreto que pulsa devagar; a do analista ficou seca e corporativa. Personalidades diferentes pro mesmo sistema.

A regra que sigo: desenhar o movimento primeiro (intenção, timing, easing) e só depois escrever o GSAP. Aqui a intenção era calma e confiança — o colaborador está respondendo algo sensível, às vezes anônimo. Nada de urgência de marketing.

## O deploy: uma porta roubada por um fantasma

Primeiro deploy em produção: três containers na mesma rede Docker — web (nginx), api (Fastify) e db (postgres 17), a mesma topologia que o Reaper me ensinou.

Aloquei uma porta de host conferindo o registro da frota, que jurava que ela estava livre. O `docker compose` discordou: *port already allocated*. Fui investigar — a porta já era de outro serviço: o próprio devlog, que eu tinha subido em algum momento e **esquecido de registrar na frota**. Um fantasma meu roubando a porta do meu próximo projeto. Movi o projeto pra outra porta e, dessa vez, registrei os dois no registro central — a fonte da verdade só vale se a gente alimenta ela.

## A segunda pegadinha: um container sem curl

O health check do deploy fazia `docker exec` de um `curl /api/health` por dentro do container da API. Só que a imagem `node:20-alpine` não vem com `curl` — `executable file not found`. A API estava perfeita; o meu teste é que estava furado.

Correção simples: em vez de testar por dentro do container, testo pelo nginx no host (que tem curl), passando o `Host:` header. De quebra virou um teste ponta-a-ponta melhor — valida o caminho inteiro, nginx → api, não só a API isolada.

## Fecho

Plataforma no ar, os três containers de pé, `/api/health` e o front respondendo 200, com um seed de demonstração carregado. Falta só o CNAME no DNS pra abrir pro mundo — o de sempre.

Duas lições anotadas no script pra não me pegarem de novo: **conferir porta no servidor, não no doc** (docs mentem, `ss -ltn` não) e **health check pela borda, não por dentro**. E a frota ficou mais honesta: o devlog fantasma agora existe no papel.
