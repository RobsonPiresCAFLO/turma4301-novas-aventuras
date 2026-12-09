# Homenagem · Turma 4301 · Novas Aventuras

Site estático (HTML + CSS + JS, sem servidor e sem banco) em homenagem à turma 4301
(3º ano do Técnico em Informática Integrado, IFPI Campus Floriano, 2024–2026).
O tema é inspirado em balões e numa casinha que voa.

## Como abrir

- **On-line (GitHub Pages):** https://robsonpirescaflo.github.io/turma4301-novas-aventuras/ (repositório `RobsonPiresCAFLO/turma4301-novas-aventuras`; tem `noindex`, então não aparece em buscadores).

- **Mais simples:** dar dois cliques em `index.html` (funciona direto no navegador, até offline;
  sem internet, as fontes trocam por fontes do sistema).
- **No Docker do laboratório:** copiar a pasta `homenagem/` para `./http` → `http://localhost/homenagem/`.
- **Python:** `python3 -m http.server 8000` dentro da pasta → `http://localhost:8000`.

## Partes do site

1. **Abertura** com a casinha voadora e os botões "Começar a aventura" e "Modo telão".
2. **Livro de Aventuras**: carta do professor para a turma.
3. **Os aventureiros**: 30 cartões em 6 "expedições" (os grupos da SNCT). Cada cartão tem o retrato em
   forma de balão, uma insígnia de explorador e um desejo de sucesso.
   Clicar num cartão abre o aluno no modo telão.
4. **Momentos da expedição**: 6 fotos da pasta `turma4301/`.
5. **A aventura está lá fora!**: a mensagem final. Ao chegar nela, sobem 30 balões com o nome de cada aluno
   (o botão "Soltar os balões da turma" repete a animação).

## Modo telão (para projetar na cerimônia)

Botão **▶ Modo telão** (ou `index.html?telao=0`). A sequência é:
capa → carta → [capa da expedição → 5 alunos] × 6 → despedida (39 telas).

| Tecla | Ação |
|---|---|
| → · espaço · Enter · PageDown | avança |
| ← · PageUp | volta |
| F | tela cheia |
| Esc | sai do telão |
| Home / End | vai para a primeira ou para a última tela |

Os passadores de slides (apresentadores) funcionam, porque enviam PageUp e PageDown.

## Editar textos

Todos os textos ficam em **`dados.js`**: a carta, os nomes dos grupos, a insígnia, o emoji e a frase de cada aluno,
as legendas do álbum e a mensagem final. É só editar o texto entre aspas.

## Fotos

- `fotos/originais/`: fotos extraídas do PDF `4301-GRUPOS-SNCT-2026.pdf`. No PDF elas têm só 75×100 px;
  aqui foram ampliadas 4×.
- `fotos/estilizadas/`: as mesmas fotos com um efeito de "pintura/cartoon" suave, feito localmente com Python/PIL.
  É a versão que o site usa por padrão.
- `fotos/pixar/`: pasta vazia, para as versões **estilo Pixar** geradas por IA. Quando existe
  `fotos/pixar/<mesmo nome>.png` (ou `.jpg`), o site usa essa foto automaticamente.

### Como gerar as versões estilo Pixar (opcional)

Não há gerador de imagens por IA instalado neste computador, então as fotos estilo Pixar precisam ser feitas
num serviço externo, como o ChatGPT, o Gemini ou o Copilot. Prompt sugerido, uma foto por vez:

> Transforme esta foto num retrato no estilo de animação 3D de filme da Disney Pixar, mantendo a pessoa
> reconhecível (formato do rosto, cabelo, óculos, cor da pele e roupa). Busto de frente, olhar simpático,
> iluminação suave e quente, fundo azul-céu claro com alguns balões coloridos desfocados.
> Formato vertical 3:4.

**Cuidados:**
- As fotos são de alunos, muitos menores de idade. Enviá-las a um serviço de IA externo depende de autorização
  (da escola ou dos responsáveis).
- Com a foto original do celular, o resultado é bem melhor do que com a miniatura de 75×100 px.

Depois, salve cada imagem em `fotos/pixar/` com o mesmo nome do arquivo de `fotos/estilizadas/`,
por exemplo `fotos/pixar/01-aline-aires-quaresma.png`.

## Regerar as fotos

Da raiz da disciplina: `python3 .claude/fontes/2026-12-08/homenagem/preparar_fotos.py`
(extrai as fotos do PDF, refaz as estilizadas e copia as fotos do álbum).

## Para testes

- `index.html?so=aventureiros` mostra só uma seção.
- `index.html?telao=10` abre o telão direto na tela 10.
