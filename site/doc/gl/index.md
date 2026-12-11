# WebC

Componentes web funcionais minimalistas, soporte multilingüe en tempo de compilación sen sobrecarga en tempo de execución e motor de sitios múltiples con HTML estático + illas dinámicas.

## Deseño central

- Sen acoplamento a frameworks en tempo de execución: os compoñentes só exportan funcións puras `(dom, ...args) => unmount` e controlan directamente o DOM nativo mediante primitivas `$` de granularidade fina
- A macro `$i18n` en tempo de compilación: durante a construción, os textos multilingües compílanse directamente en paquetes de idiomas fragmentados baixo demanda, con espazos numéricos e sen sobrecarga de peches dispersos
- Cadea de distribución sen dependencias: `webc dl` e `webc pub` xeran código fonte de compoñentes que non require instalación con npm e que se pode importar directamente no navegador mediante URL ESM ou copiar localmente para usalo
- Prioridade ao contido estático e illas dinámicas (SSG + Islands): a documentación principal, a navegación, o catálogo de compoñentes e as fórmulas MathML xéranse directamente como HTML semántico completo durante a construción; a busca, o cambio de idioma, a copia de código e os sandboxes de compoñentes mellóranse progresivamente mediante illas lixeiras

> [!TIP]
> Executa `bun dev` no terminal para previsualizar este sitio en tempo real en `http://127.0.0.1:3000`, con recarga en quente de `.md`, `.pug` e `.nt`.

## Inicio rápido

```sh
bun dev
bun site --ext .html --preview
```
