# WebC

Componentes funcionales minimalistas para Web y Lynx, multilingüismo en tiempo de compilación sin sobrecarga en tiempo de ejecución y motor de sitios estáticos HTML + islas dinámicas.

## Diseño principal

- Sin acoplamiento de framework en tiempo de ejecución: los componentes solo exportan funciones puras `(dom, ...args) => unmount` y, mediante primitivas `$` de granularidad fina, sincronizan el DOM de Web con el PAPI de Elementos de Lynx
- Macro `$i18n` en tiempo de compilación: en la fase de construcción, el texto multilingüe se compila directamente en paquetes de idioma fragmentados bajo demanda con ranuras numéricas y sin sobrecarga de cierres dispersos
- Cadena de distribución sin dependencias: `webc dl` y `webc pub` generan el código fuente de componentes que no requieren instalación de npm, importables directamente por URL ESM en el navegador o copiables localmente para su uso
- Prioridad a lo estático, islas dinámicas (SSG + Islands): la documentación principal, la navegación, el catálogo de componentes y las fórmulas en MathML se generan como HTML semántico completo en tiempo de construcción; la búsqueda, el cambio de idioma, la copia de código y el sandbox de componentes se mejoran progresivamente mediante islas ligeras

> [!TIP]
> Ejecuta `bun dev` en la terminal para previsualizar este sitio en tiempo real en `http://127.0.0.1:3000`, con soporte para actualización en caliente de `.md`, `.pug` y `.nt`.

## Inicio rápido

```sh
bun dev
bun site --ext .html --preview
```
