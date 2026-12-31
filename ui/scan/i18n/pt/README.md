# scan: varredura de caracteres e escape

Uma ferramenta em JS puro, compartilhada entre o analisador de Markdown e o de fórmulas matemáticas. Importe conforme necessário, sem carregar o analisador, estilos ou fontes.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Os índices são calculados com base nos code units UTF-16 da string JavaScript e podem ser passados diretamente para `slice`.

- `scanWhile(src, i, match)` começa em `i` e retorna a posição do primeiro caractere que não satisfaz `match(código do caractere)`; ao atingir o final, retorna o comprimento da string.
- `skipWs(src, i)` pula espaços e tabulações. `runEnd(src, i, cc)` parte do caractere já correspondido e retorna a posição final da sequência de caracteres idênticos.
- `pairEnd(src, start, left, right, skip, stop)` começa um caractere após o parêntese de abertura e retorna a posição do parêntese de fechamento correspondente. Suporta aninhamento e escape com barra invertida; se faltar o parêntese de fechamento, retorna `-1`. Opcionalmente, `skip(src, i, cc)` retorna o último índice a ser pulado, e `stop(cc)` permite encerrar antecipadamente no nível mais externo; se acionado em um contexto aninhado, retorna `-1`.
- `escHtml(text)` escapa caracteres especiais em texto HTML.
