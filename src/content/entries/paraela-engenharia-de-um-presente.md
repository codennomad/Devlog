---
title: ParaEla — a engenharia de um presente com o tom certo
date: 2026-07-22
summary: "Um site-presente pra uma amiga. O requisito mais difícil não era técnico — era emocional: celebrar a pessoa sem nenhuma pressão romântica."
projects: ["paraela"]
tags: ["design", "produto", "pwa"]
---

Fiz um site-presente pra uma amiga — dev de hardware. Tecnicamente é a coisa mais simples possível: um único arquivo HTML, offline, que virou PWA instalável.

O difícil não foi o código.

## O requisito era o tom

Ela deixou claro que quer **só amizade** e que **não curte surpresa nem gesto grande**. Isso vira uma restrição de design de verdade, tão dura quanto "tem que rodar offline":

- Zero declaração, zero romance.
- Nada de gesto pesado que pressione.
- Celebrar **quem ela é** — os bichos dela, os games, a tecnologia, a viagem ao Japão — não o que eu sinto.
- Entregar leve, no tempo dela.

Todo o resto — boot de terminal, grid, cards de vidro, a estética tech que ela curte — é enfeite. O trabalho real foi calibrar o conteúdo pra ele nunca ultrapassar a linha.

## O técnico, resumido

Single-file, tudo editável num bloco `CONFIG` no topo. PWA com manifest + service worker + ícones gerados. Está no ar num subdomínio privado da frota.

Foi aqui também que descobri que o DNS da frota usa **wildcard** `*.codennomad.com` — subdomínio novo resolve sozinho, só preciso adicionar o ingress no túnel. Detalhe pequeno que economizou passo em todo deploy desde então.

## Fecho

A parte de engenharia que eu mais tenho orgulho nesse projeto é invisível: é o que eu **não** coloquei. Restrição emocional também é spec.
