---
title: Um simulado náutico que sobreviveu à máquina morrer
date: 2026-07-08
summary: A máquina que hospedava o simulado de habilitação náutica ficou offline. Migrar o app foi a parte fácil — o difícil foi ressuscitar o túnel do Cloudflare sem o token.
projects: ["arraia"]
tags: ["infra", "cloudflare", "pm2", "migração"]
---

O simulado de habilitação náutica ("Arrais Amador"), de um cliente, rodava numa máquina separada do resto da frota. Um dia ela simplesmente ficou offline — e o site do cliente foi junto.

## Migrar o app foi trivial

Subi o `dist/` (build local do projeto) pra máquina nova, Ubuntu 26.04. Node 22, PM2 global, e:

```bash
pm2 serve dist <porta> --spa --name simulador-nautico
pm2 save
```

Configurei o `pm2-*.service` no systemd pra ele voltar sozinho no boot — a lição da última vez que caiu (o PC desligou e o PM2 não tinha startup registrado).

## O problema real: o túnel

O domínio era exposto por um túnel do Cloudflare que vivia na máquina morta. Pra servir da máquina nova eu precisava do **token do túnel** — que eu não tinha anotado em lugar nenhum.

Onde ele estava? Enterrado num transcript de uma sessão antiga de trabalho. Achei fazendo `grep` por um fragmento do token nos arquivos `.jsonl` do histórico:

```bash
grep -r "<fragmento-base64>" ~/.claude/projects/**/*.jsonl
```

Com o token na mão: `sudo cloudflared service install <token>` na máquina nova, e o site do cliente voltou a responder 200 — agora servindo do lugar certo.

## Fecho

Desativei a máquina antiga de vez: quando ela religou, o PM2 dela tentou ressuscitar os processos velhos. Deletei tudo e esvaziei o dump com `pm2 save --force`, pra ela nunca mais brigar pelo domínio.

**Lição:** segredo de infra que só existe numa máquina é segredo que você vai perder. Hoje isso viraria uma entrada aqui antes de sumir.
