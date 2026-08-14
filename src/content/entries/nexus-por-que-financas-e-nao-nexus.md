---
title: 'Nexus Finance — por que ficou em "financas" e não "nexus"'
date: 2026-08-02
summary: O codinome do projeto é Nexus. O domínio óbvio seria nexus.codennomad.com. Ele foi pra financas.codennomad.com — e o motivo é uma lição sobre conhecer a própria infra.
projects: ["nexus"]
tags: ["infra", "decisão", "deploy"]
---

O **Nexus Finance** é um PWA offline-first de finanças pessoais — painel operacional da vida financeira, não planilha. Dinheiro em centavos inteiros, IndexedDB em vez do blob no localStorage, arquitetura feature-based. Na hora do deploy, o domínio óbvio era `nexus.codennomad.com`.

Só que `nexus.codennomad.com` **já era outra coisa**.

## O subdomínio estava ocupado

Tinha um app antigo rodando ali — um `nexus-server`, dashboard em Express, com estado próprio em disco e processo PM2. Coisa que eu mesmo tinha subido meses antes e esquecido.

Duas opções:

1. Derrubar o app velho e assumir o domínio.
2. Deixar o legado intacto e usar um subdomínio novo.

Escolhi a segunda. Derrubar algo que ainda responde, só pra reaproveitar um nome, é como se troca de risco por vaidade. O Nexus Finance foi pra **`financas.codennomad.com`** — que, de bônus, é mais descritivo do que o codinome.

## A lição virou ferramenta

Esse quase-acidente foi o empurrão pra eu criar **um registro central** — a fonte única da verdade da frota: todo domínio, porta, runtime e script de deploy num lugar só. Antes disso, a resposta pra "esse subdomínio está livre?" morava na minha memória. Agora mora num arquivo.

**Regra que ficou:** conferir o mapa antes de alocar qualquer coisa. Colisão silenciosa custa mais caro que dois minutos de leitura.
