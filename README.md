# 🍉 Fruit Ninja (HTML, CSS, JS + Visão Computacional)

Jogo estilo **Fruit Ninja** desenvolvido com HTML5 Canvas, CSS3, JavaScript puro, Web Audio API e **MediaPipe Hands** para controle por gestos via webcam.

## 📁 Estrutura do Projeto

- `index.html` — Estrutura das telas (Início, Lojinha, Jogo e Game Over) e carregamento do MediaPipe Hands.
- `style.css` — Estilização da interface, HUD, loja e bordas visuais dos power-ups.
- `game.js` — Lógica do jogo, física, combos, power-ups, fruta gigante, loja (`localStorage`), áudio sintetizado e visão computacional.
- `Makefile` — Atalhos para iniciar o servidor local e validar o código.

## ✨ Funcionalidades

- **Modos de controle**:
  - **🖱️ Mouse**: segure o clique para ativar a lâmina e solte para parar de cortar.
  - **📷 Câmera (Visão Computacional)**: usa a webcam como fundo da tela em tempo real e rastreia o dedo indicador:
    - **☝️ Dedo indicador levantado**: lâmina corta.
    - **✊ Mão fechada**: lâmina para de cortar.
    - **👍 Joinha**: inicia ou recomeça a partida.
- **Frutas, Bombas e Fruta Gigante**:
  - Lançamento pela parte inferior centralizada em 75% da largura da tela, com velocidade e quantidade progressivas ao longo do tempo.
  - **3 vidas**: deixar uma fruta cair custa 1 vida.
  - **Bombas**: cortar uma bomba encerra a partida imediatamente.
  - **Fruta Gigante**: exige 5 cortes para quebrar e concede bônus de pontos.
- **Combos e Power-ups**:
  - **Combo**: cortar 3 ou mais frutas em sequência rápida concede bônus de pontos.
  - **⚡ 2x Pontos**: dobra os pontos obtidos por 8 segundos.
  - **❄️ Câmera Lenta**: reduz a velocidade dos objetos por 6 segundos.
- **Lojinha, Moedas e Highscore**:
  - Cada ponto obtido equivale a **1 moeda** acumulada entre partidas.
  - Desbloqueie e equipe novos **Fundos**, **Sets de Frutas** e **Lâminas** (salvos no `localStorage`).
  - Recorde (**Highscore**) salvo localmente.
- **Efeitos sonoros**: sintetizados via Web Audio API, sem arquivos de áudio externos.

## 🚀 Como Executar

> **Importante:** o modo **📷 Câmera** exige abrir o jogo via `http://localhost` (não funciona diretamente por `file://`).

Usando o `Makefile`:

```bash
make run    # Abre http://localhost:8000 no navegador e inicia o servidor local
```

Outros comandos disponíveis:

```bash
make serve  # Inicia apenas o servidor HTTP local (porta padrão: 8000)
make open   # Abre http://localhost:8000 no navegador
make check  # Valida a sintaxe de game.js com Node.js
make help   # Lista os comandos disponíveis
```

Ou manualmente com Python:

```bash
python -m http.server 8000
```
