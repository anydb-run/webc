# Converter diagramas de fluxo de Mermaid a SVG

Na área de demostración, pode cambiar entre a rama de caché, o reintento en caso de fallo e a agrupación de servizos; basta con editar o código fonte para ver a vista previa. Cada exemplo conserva as súas modificacións de forma independente; ao premer en «Restablecer exemplo», só se restablece o exemplo actual.

Tanto o navegador como o servidor poden xerar directamente diagramas de fluxo, sen necesidade de acceder aos elementos da páxina. O compoñente Markdown `Md` só carga o renderizador cando atopa un bloque de código `mermaid`.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Capa de acceso"]
    direction LR
    A["Ponteiro<br>9000"] --> B["Servizo"]
  end
  B ==>|Escritura| C[("Almacenamento")]`)
```

- `mermaid(src)` devolve de forma sincrónica unha cadea SVG. Se o tipo de diagrama non é compatible ou non hai nodos, devolve unha cadea baleira e `Md` conserva o bloque de código orixinal.
- `isFlowchart(src)` só comprueba a declaración `flowchart` ou `graph`; cando se importa por separado, non carga o código de disposición nin de debuxo.
- Se se necesitan ler as coordenadas dos nodos, pódense chamar sucesivamente a `parseFlow(src)`, `layoutGraph(parsed)` e `renderSvg(layout)`. Se a análise falla, `parseFlow` devolve `null`.

## Disposición

- Admite `TD`, `TB`, `BT`, `LR` e `RL`. Para os grupos anidados, pódese especificar unha dirección concreta mediante `direction`.
- A cabeceira do grupo sitúase por riba do bordo, cunha liña curta á esquerda aliñada con este. As conexións entre capas desvíanse pola parte exterior da capa intermedia. En pantallas estreitas, é posible facer unha rolague horizontal dentro do diagrama de `Md`.
- Nos dous lados dunha conexión pódense omitir os espazos, por exemplo `A-->B`. Use `A & B --> C` para fusionar ramas e `A -.->|Reintento| A` para debuxar un bucle propio.
- Nun nodo pódense empregar `<br>`, `\n` ou o salto de liña entre comas para crear varias liñas. A primeira liña mostra o nome e as seguintes amosan a descrición cun tamaño de letra menor.
- Admite rectángulos, rectángulos con cantos arredondados, cápsulas, cilindros, rombos, círculos e nodos de subproceso, así como liñas continuas, discontinuas, grosas e frechas bidireccionais.

Un nodo tamén se pode escribir como `A@{ shape: cyl, label: "数据库" }`. As formas non compatibles móstranse como rectángulos coa etiqueta. As conexións poden levar numeración; de momento non se procesan as animacións nin as curvas personalizadas.

## Expansión e validación

- Ao engadir unha sintaxe de nodo, rexistre os delimitadores inicial e final e o nome da forma na táboa de formas de `node.js`. Os delimitadores iniciais máis longos colócanse antes dos máis curtos; por exemplo, primeiro faise coincidir `[[` e despois `[`.
- `scan.js` encárgase de localizar os límites das instrucións, dos atributos e das etiquetas. As comas, os puntos e comas e os saltos de liña que estean entre comas consérvanse; os parénteses nos valores dos atributos poden ser anidados. O estilo segue a validarse por separado por `style.js`.
- `rank.js` percorre os nodos mediante unha pila explícita e só elimina as arestas de retroceso e as arestas duplicadas ao calcular os niveis. `route.js` asigna os portos segundo as conexións orixinais e só se fai unha mostra da curva cando a gráfica inclúe etiquetas nas conexións.
- Tras modificar a sintaxe ou o deseño, execute `bun test test/mermaid.test.js test/dist.test.js` para comprobar a estrutura da gráfica, as coordenadas e o tamaño do código introducido baixo demanda. Use a demostración da páxina para revisar as ramas, os bucles propios e os grupos.

## Paleta de cores

O grupo máis externo e as etiquetas das conexións son transparentes; os grupos anidados son de gris claro e os nodos teñen fondo branco. As liñas interrómpense no bordo das etiquetas para evitar que atravesen o texto. Por defecto, non se empregan sombras.

- `--mmd-border` controla de maneira uniforme os bordos dos grupos e dos nodos.
- `--mmd-accent` controla a liña curta da cabeceira, a liña grosa e as súas etiquetas; por defecto, herda a cor principal do sitio `--c-main`. `--mmd-line` controla as liñas normais.
- `--mmd-fg` e `--mmd-sub` controlan, respectivamente, o texto principal e o texto explicativo. As etiquetas das liñas empregan un tipo semigroso; o bordo e o texto teñen a mesma cor e o grosor da liña axústase ao dos trazos do texto. As etiquetas das liñas grosas usan a cor principal, mentres que as etiquetas normais usan a cor do texto explicativo.
- `--mmd-group` controla o fondo dos grupos anidados e `--mmd-card` o fondo dos nodos. `--mmd-node` pode substituír o fondo predeterminado dos nodos.
- As cores dos nodos especificadas no diagrama mediante `style` ou `classDef` teñen prioridade sobre o estilo predeterminado.
