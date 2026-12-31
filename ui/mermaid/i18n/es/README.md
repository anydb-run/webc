# Convertir diagramas de flujo Mermaid a SVG

En el área de demostración, cambie entre la rama de caché, el reintento ante fallos y el agrupamiento de servicios; edite el código fuente para ver una vista previa. Cada ejemplo conserva sus modificaciones de forma independiente; al hacer clic en «Restaurar ejemplo», solo se restablece el ejemplo actual.

Tanto el navegador como el servidor pueden generar diagramas de flujo directamente, sin necesidad de acceder a elementos de la página. El componente de Markdown `Md` solo carga el renderizador cuando encuentra un bloque de código `mermaid`.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Capa de acceso"]
    direction LR
    A["Gateway<br>9000"] --> B["Servicio"]
  end
  B ==>|Escritura| C[("Almacenamiento")]`)
```

- `mermaid(src)` devuelve de forma síncrona una cadena SVG. Si el tipo de gráfico no es compatible o no hay nodos, devuelve una cadena vacía y `Md` conserva el bloque de código original.
- `isFlowchart(src)` solo verifica la declaración de `flowchart` o `graph`; al importarlo de forma independiente no carga el código de distribución ni de dibujo.
- Para leer las coordenadas de los nodos, se pueden llamar secuencialmente `parseFlow(src)`, `layoutGraph(parsed)` y `renderSvg(layout)`. En caso de error de análisis, `parseFlow` devuelve `null`.

## Distribución

- Se admiten `TD`, `TB`, `BT`, `LR` y `RL`. Los grupos anidados pueden especificar una dirección independiente mediante `direction`.
- El título del grupo se sitúa sobre el borde; la línea corta de la izquierda se alinea con el borde. Las líneas de conexión que cruzan capas rodean por el exterior de la capa intermedia. En pantallas estrechas, el diagrama dentro de `Md` permite desplazamiento horizontal.
- Los espacios a ambos lados de una conexión pueden omitirse, por ejemplo, `A-->B`. Use `A & B --> C` para fusionar ramas y `A -.->|Reintentar| A` para dibujar un bucle propio.
- Los nodos pueden dividirse en varias líneas con `<br>`, `\n` o un salto de línea entre comillas. La primera línea muestra el nombre, y las siguientes muestran la descripción con un tamaño de fuente más pequeño.
- Se admiten nodos de rectángulo, rectángulo con esquinas redondeadas, cápsula, cilindro, rombo, círculo y subproceso, así como líneas sólidas, líneas punteadas, líneas gruesas y flechas bidireccionales.

Los nodos también pueden escribirse como `A@{ shape: cyl, label: "数据库" }`. Las formas no compatibles se muestran como rectángulos con la etiqueta. Las conexiones pueden llevar un número, aunque por ahora no se admiten animaciones ni curvas personalizadas.

## Extensiones y validación

- Al añadir una nueva sintaxis de nodo, regístrela en la tabla de formas de `node.js` junto con sus delimitadores de inicio y fin y su nombre de forma. Coloque los delimitadores de inicio largos antes que los cortos; por ejemplo, que coincida primero `[[` y luego `[`.
- `scan.js` localiza los límites de las sentencias, los atributos y las etiquetas. Las comas, los puntos y coma y los saltos de línea dentro de las comillas se conservan; los paréntesis dentro de los valores de los atributos pueden anidarse. El estilo sigue validándose de forma independiente mediante `style.js`.
- `rank.js` recorre los nodos mediante una pila explícita y solo elimina los arcos de retroceso y las aristas duplicadas al calcular los niveles. `route.js` asigna los puertos según las conexiones originales y solo muestrea las curvas cuando el grafo contiene etiquetas en las conexiones.
- Tras modificar la sintaxis o el diseño, ejecute `bun test test/mermaid.test.js test/dist.test.js` para comprobar la estructura del grafo, las coordenadas y el tamaño de las importaciones bajo demanda. Use la demostración de la página para revisar las ramas, los bucles propios y los grupos.

## Colores

El grupo más externo y las etiquetas de conexión son transparentes; los grupos anidados son gris claro y los nodos tienen fondo blanco. Las líneas se interrumpen en el borde de la etiqueta para evitar atravesar el texto. Por defecto no se usa sombra.

- `--mmd-border` controla de forma unificada los bordes de los grupos y los nodos.
- `--mmd-accent` controla la línea corta del título, las líneas gruesas y sus etiquetas; por defecto hereda el color principal del sitio `--c-main`. `--mmd-line` controla las líneas de conexión normales.
- `--mmd-fg` y `--mmd-sub` controlan respectivamente el texto principal y el texto descriptivo. Las etiquetas de conexión usan semibold; el borde tiene el mismo color que el texto, el grosor de la línea se ajusta según el grosor del trazo, las etiquetas de líneas gruesas usan el color principal y las etiquetas normales usan el color del texto descriptivo.
- `--mmd-group` controla el color de fondo de los grupos anidados y `--mmd-card` el de los nodos. `--mmd-node` permite sobrescribir el color de fondo de los nodos.
- Los colores de nodo especificados en el diagrama con `style` o `classDef` tienen prioridad sobre los estilos predeterminados.
