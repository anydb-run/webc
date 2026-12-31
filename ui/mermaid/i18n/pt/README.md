# Converter fluxogramas Mermaid para SVG

Na área de demonstração, alterne entre o branch de cache, a repetição em caso de falha e o agrupamento de serviços; edite o código-fonte para visualizar a prévia. Cada exemplo preserva suas alterações de forma independente; clicar em「Restaurar exemplo」redefine apenas o exemplo atual.

Tanto o navegador quanto o servidor podem gerar fluxogramas diretamente, sem necessidade de acessar elementos da página. O componente Markdown `Md` carrega o renderizador apenas ao encontrar um bloco de código `mermaid`.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Camada de acesso"]
    direction LR
    A["Gateway<br>9000"] --> B["Serviço"]
  end
  B ==>|Escrita| C[("Armazenamento")]`)
```

- `mermaid(src)` retorna de forma síncrona uma string SVG. Quando o tipo de gráfico não é suportado ou não há nós, retorna uma string vazia, e `Md` preserva o bloco de código original.
- `isFlowchart(src)` verifica apenas a declaração de `flowchart` ou `graph`; quando importado isoladamente, não carrega o código de layout e renderização.
- Para ler as coordenadas dos nós, chame sequencialmente `parseFlow(src)`, `layoutGraph(parsed)` e `renderSvg(layout)`. Em caso de falha na análise, `parseFlow` retorna `null`.

## Layout

- Suporta `TD`, `TB`, `BT`, `LR` e `RL`. Grupos aninhados podem ter a direção especificada individualmente via `direction`.
- O título do grupo fica acima da borda, com a linha curta à esquerda alinhada à borda. Conexões entre camadas contornam o exterior da camada intermediária. Em telas estreitas, é possível rolar horizontalmente dentro do diagrama `Md`.
- Os espaços nas laterais da conexão podem ser omitidos, por exemplo `A-->B`. Use `A & B --> C` para fundir ramificações e `A -.->|tentativa| A` para desenhar um laço.
- Os nós podem usar `<br>`, `\n` ou caracteres de quebra de linha dentro de aspas para dividir a linha. A primeira linha exibe o nome; as subsequentes exibem a descrição em fonte menor.
- Suporta nós retangulares, retângulos com cantos arredondados, cápsulas, cilindros, losangos, círculos e nós de subfluxo, além de linhas sólidas, tracejadas, grossas e setas bidirecionais.

O nó também pode ser escrito como `A@{ shape: cyl, label: "数据库" }`. Formas não suportadas exibem o rótulo em um retângulo. As conexões podem ter numeração; animações e curvas personalizadas ainda não são processadas.

## Extensão e validação

- Ao adicionar sintaxe de nós, registre os delimitadores inicial e final e o nome da forma na tabela de formas em `node.js`. Coloque delimitadores iniciais mais longos antes dos mais curtos; por exemplo, corresponda `[[` antes de `[`.
- `scan.js` é responsável por localizar as fronteiras de enunciados, atributos e rótulos. Vírgulas, pontos e vírgulas e quebras de linha dentro de aspas são preservados; parênteses em valores de atributos podem ser aninhados. O estilo ainda é validado separadamente por `style.js`.
- `rank.js` percorre os nós usando uma pilha explícita, removendo arestas de retorno e arestas duplicadas apenas ao calcular os níveis. `route.js` atribui portas de acordo com as conexões originais; curvas são amostradas apenas quando o diagrama possui rótulos de conexão.
- Após modificar a sintaxe ou o layout, execute `bun test test/mermaid.test.js test/dist.test.js` para verificar a estrutura do grafo, as coordenadas e o tamanho das importações sob demanda. Use a demonstração na página para revisar ramificações, laços e agrupamentos.

## Cores

O grupo mais externo e as etiquetas de conexão são transparentes, grupos aninhados têm fundo cinza-claro e os nós têm fundo branco. As linhas de conexão se interrompem na borda das etiquetas, evitando atravessar o texto. Por padrão, não se usa sombra.

- `--mmd-border` controla de forma unificada as bordas dos grupos e dos nós.
- `--mmd-accent` controla a linha curta do título, as linhas grossas e suas etiquetas, seguindo por padrão a cor principal do site `--c-main`. `--mmd-line` controla as conexões comuns.
- `--mmd-fg` e `--mmd-sub` controlam, respectivamente, o texto principal e o texto de descrição. As etiquetas de conexão usam meio negrito, a borda tem a mesma cor do texto, a espessura da linha é proporcional à espessura dos traços do texto, as etiquetas de linhas grossas usam a cor principal e as etiquetas comuns usam a cor do texto de descrição.
- `--mmd-group` controla a cor de fundo dos grupos aninhados, `--mmd-card` controla a cor de fundo dos nós. `--mmd-node` pode sobrescrever a cor de fundo dos nós.
- As cores de nós especificadas com `style` ou `classDef` no diagrama têm precedência sobre os estilos padrão.
