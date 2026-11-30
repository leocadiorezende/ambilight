# Projeto Ambilight · Sala de cinema

Site estático com o projeto completo de ambilight e imersão da sala: arquitetura do sinal, zonas de luz, elétrica, obra, lista de compras e passo a passo.

## Resumo do projeto

- **TV:** Samsung S85H 55" OLED (2026)
- **Fontes de vídeo:** Fire TV Stick 4K Max e PS5, via switch HDMI e splitter HDMI com redução de resolução (4K 60 Hz HDR)
- **Processamento:** Raspberry Pi 5 com HyperHDR e placa de captura USB MS2130
- **Luzes:** ~1.120 LEDs (com TV de 55") WS2815 12 V na versão "Parede da TV": halo atrás da TV e quadro de ripas nos 4 cantos da parede da TV (com rack, também embaixo do rack), 1 controlador WLED com Ethernet e 2 fontes Mean Well LRS-200-12
- **Som:** JBL Bar 5.1 ligada por HDMI ARC

## Como ver o site

Abra o `index.html` no navegador. O site não tem etapa de build nem dependências; usa só HTML, CSS e JavaScript.

## Estrutura

```
index.html              conteúdo das seções
assets/css/style.css    visual, animações e versão para impressão
assets/js/state.js      escolha com rack / sem rack, salva no navegador
assets/js/main.js       demonstração, calculadoras, zonas, compras, pendências e passo a passo
assets/js/scenes.js     cenas de vídeo de exemplo usadas nos simuladores
assets/js/sim.js        simulador 2D da sala (vista do sofá)
assets/js/room3d.js     sala em 3D (Three.js)
assets/js/ripa3d.js     montagem da ripa e canto da porta em 3D
assets/js/ripacalc.js   calculadora de visibilidade da fita
```

Para editar a lista de compras ou o passo a passo, altere os arrays `shop` e `steps` em `assets/js/main.js`.

As partes 3D usam módulos JavaScript, que não carregam abrindo o arquivo direto (`file://`). Para testar no computador, sirva a pasta por HTTP, por exemplo com `python3 -m http.server`.

Os preços da lista são estimativas aproximadas para planejamento e precisam ser conferidos nas lojas.
