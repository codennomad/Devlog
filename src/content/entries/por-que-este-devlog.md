---
title: Por que este devlog existe
date: 2026-08-04
summary: A diferença entre saber o estado de um sistema agora e lembrar como ele chegou até aqui. Um é status page. O outro é isto.
projects: []
tags: ["meta", "processo"]
---

Eu já tenho um jeito de saber se a frota está de pé: o **Helm** mostra o estado técnico _agora_ — online, offline, uptime, uso de RAM. Útil, mas mudo. Ele não conta **como** cada coisa chegou onde está.

Essa história hoje vive em dois lugares frágeis: a minha cabeça e a memória do meu agente. Se daqui a um ano alguém — inclusive eu — quiser saber por que o Nexus Finance foi parar em `financas` e não em `nexus`, ou como o simulado náutico sobreviveu a uma máquina morrer, a resposta não existe em lugar nenhum durável.

Um devlog é essa história publicada.

## Status page ≠ devlog

- **Status page** é estado técnico no presente: ligado/desligado.
- **Devlog** é narrativa ao longo do tempo: decisões, erros, correções, evolução.

Um responde "está funcionando?". O outro responde "por que é assim?".

## Três propósitos

1. **Portfólio** — mostra como eu penso, não só o resultado final. Código pronto esconde as decisões; aqui elas ficam à mostra.
2. **Memória externa** — reduz a dependência de lembrar tudo (ou de perguntar pro agente).
3. **Pretexto pra documentar** — se existe um lugar pra escrever, o hábito nasce.

Sem banco de dados, sem build pesado. Uma entrada = um arquivo markdown. Do jeito que documentação devia ser.
