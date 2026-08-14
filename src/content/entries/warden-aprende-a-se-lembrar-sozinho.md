---
title: Warden aprende a se lembrar sozinho
date: 2026-08-04
summary: "Meu agente-mestre de Discord ganhou três coisas num dia: respostas que aparecem ao vivo, um prompt que finalmente cacheia, e memória que ele consolida sozinho ao fim da conversa."
projects: ["warden"]
tags: ["agente", "claude-sdk", "latência", "memória"]
---

O **Warden** é o agente-mestre da frota: um bot de Discord construído sobre o Claude Agent SDK, que roda pela minha assinatura e serve também de painel de controle. Hoje ele deu um salto em duas frentes — velocidade e memória.

## Latência: o bot que respondia do nada

Antes, o Warden esperava a _run_ inteira terminar — até 10 turnos de ferramentas — antes de postar qualquer coisa. Você via só "digitando…" e, do nada, um textão. Três correções seguras:

- **Streaming token-a-token.** Ligando `includePartialMessages`, o texto agora sai ao vivo, editando a mensagem no Discord conforme é gerado. A latência percebida despenca.
- **Prompt cacheável.** Um `df -h` bloqueante rodava a cada mensagem e injetava dados voláteis no system prompt — o que estragava o cache. Tirei do caminho quente; as stats ao vivo agora só saem sob demanda, por ferramenta.
- **Memória lida uma vez.** O cofre de memória era varrido e parseado duas vezes por mensagem. Agora é uma.

## Memória: consolidação automática

A parte que eu mais curti. Quando um canal fica ocioso depois de uma conversa, o Warden **retoma a própria sessão**, reflete em silêncio sobre o que rolou e salva sozinho o que for durável — usando as ferramentas de memória que ele já tinha, e checando antes pra não duplicar. Depois, descarta a sessão: fim de sessão limpo.

O efeito é um agente que não depende de eu mandar "lembra disso". Ele destila e guarda por conta própria.

## Fecho

É meio poético que uma das entradas que semearam este devlog seja sobre um agente que também está aprendendo a manter a própria memória externa. Ele guarda a dele; eu guardo a minha aqui.
