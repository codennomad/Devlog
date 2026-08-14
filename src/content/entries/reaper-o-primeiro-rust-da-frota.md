---
title: Reaper — o primeiro backend Rust da frota
date: 2026-08-03
summary: 'Meu "X próprio", um microblog single-author. Podia ter sido mais um Fastify. Escolhi Rust de propósito — e o Postgres me ensinou uma pegadinha de container no caminho.'
projects: ["reaper"]
tags: ["rust", "docker", "backend", "decisão"]
---

O **Reaper** é o meu "X próprio": um microblog single-author (só eu posto, o público lê), com a persona SHINIGAMI. Preto mono, vermelho sangue, scanlines, glitch no wordmark — estética de terminal.

Todos os backends da frota até aqui eram Fastify/TS ou FastAPI. Pro Reaper eu escolhi **Rust** (axum + SQLx + Postgres) de propósito. Parte performance, parte identidade — combina com o bio "Escrevo em Rust, penso em binário". Se é o meu cantinho, que sirva também de desculpa pra afiar a ferramenta.

## A pegadinha do Postgres em container

O deploy são 3 containers Docker na mesma rede: `reaper-web` (nginx), `reaper-api` (o Rust, buildado no servidor) e `reaper-db` (postgres:16).

Meu instinto era usar o Postgres que já roda no host. Não deu: o container do Rust não alcança o `pg_hba` do host — a autenticação simplesmente não passa da rede do container pra fora. Solução foi subir o **Postgres também em container**, na mesma rede Docker. Aí a conexão é entre vizinhos e funciona.

## A outra pegadinha: nginx e /uploads

Upload de imagem/gif com strip de EXIF no servidor. Mas as imagens vinham 404. O motivo: a regra de assets estáticos do nginx (`\.(jpg|png|...)$`) capturava a URL antes da regra de proxy do `/uploads/` e tentava servir do root da SPA.

Correção: `location ^~ /uploads/`. O `^~` faz o nginx parar de procurar regex assim que casa o prefixo. Uma linha, um dia de confusão.

## Fecho

Primeiro Rust em produção na frota. `cargo check` verde, deploy feito, avatar e banner do SHINIGAMI servindo. Valeu o atrito de sair da zona de conforto — e as duas pegadinhas já estão anotadas no script de deploy pra não me pegarem de novo.
