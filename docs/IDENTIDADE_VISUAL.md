# Identidade visual — Biblioteca Online

A Biblioteca Online preserva a sensação de papel, madeira e leitura confortável. A identidade compartilhada usa marfim, ameixa, rosa antigo, lavanda e cacau sem transformar a biblioteca em um painel corporativo.

## Papéis

- Fundo de leitura: `#FBF7F6`.
- Superfície: `#FFFCFB`.
- Texto principal: `#30242D`.
- Texto auxiliar: `#62545F`.
- Ação principal: ameixa `#6D3F67`, texto branco.
- Ação de sucesso: verde floresta `#36664F`, texto branco.
- Erro: vermelho profundo `#A02F42`, texto branco.
- Rosa antigo: `#9C4568`.
- Lavanda: `#5D4770`.
- Dourado: `#805B1D`, apenas como destaque/aviso com texto em par contrastante.
- Azul de informação: `#365C83`.

Os tokens usados pela aplicação ficam em `app/src/tema.js`. Não criar hex diferentes diretamente em telas; acrescentar um token com nome semântico e verificar a combinação.

## Acessibilidade

- Texto comum: mínimo de 4,5:1.
- Componentes e foco: mínimo de 3:1 contra as cores adjacentes.
- Não usar cor como único indicador de estado.
- Manter os alvos de toque com pelo menos 48 dp.
- Preservar contraste de leitura e não usar rosa ou dourado claro como texto sobre fundo claro.
- Verificar qualquer alteração de paleta por meio de `app/src/tema.test.js`.

A Biblioteca Online é um produto de leitura. O texto do livro deve ter prioridade sobre decoração, ilustração e cor de marca.
