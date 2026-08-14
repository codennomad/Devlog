---
title: A faxina da frota — quando duas apps brigaram pela mesma porta
date: 2026-08-03
summary: 17 domínios no ar, 221 scripts de deploy acumulados e uma colisão de porta entre o Helm e o Reaper. Dia de arrumar a casa e criar uma fonte única da verdade.
projects: ["frota", "helm"]
tags: ["infra", "manutenção", "reverse-proxy"]
---

A frota cresceu rápido: 17 domínios no ar (mais um honeypot local), cada um um container nginx atrás de um reverse proxy, atrás de um túnel. Crescimento rápido deixa entulho — e o entulho começou a dar prejuízo.

## O sintoma: colisão de porta

O Helm e o Reaper acabaram configurados pra mesma porta de host. Dois apps não cabem numa porta só — um sobe, o outro quebra em silêncio. Movi o Helm pra outra porta e a briga acabou.

Mas o bug real não era a porta. Era eu não ter **um lugar** que dissesse quais portas já estavam ocupadas. A informação estava espalhada em cópias de config, num registro desatualizado e na minha cabeça.

## A limpeza

- **Um registro central** como fonte única da verdade: todo domínio, porta, runtime e script de deploy, num arquivo só. Se algo divergir, esse registro manda.
- **221 scripts one-off** do diretório de deploy foram pro `_archive/`. Sobrou um `deploy_*.mjs` canônico por projeto.
- Apps legados mortos (um NEXUS antigo, um agente protótipo) desativados e arquivados.
- APIs que não tinham home page (Aegis, Flags) passaram a redirecionar `/` → `/docs`.

## Fecho

Faxina não é glamour, mas é o que impede a próxima colisão silenciosa. A regra que ficou coladas na parede: **conferir o mapa de portas do registro central antes de alocar qualquer coisa nova.** Foi a falta disso que juntou Helm e Reaper na mesma porta.
