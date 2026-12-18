# WebC

Componentes web funcionales minimalistas, multilingüe en tiempo de compilación con cero sobrecarga en tiempo de ejecución y motor de sitios estáticos HTML + islas dinámicas.

## Diseño central

- Cero acoplamiento de framework en tiempo de ejecución: los componentes solo exportan funciones puras `(dom, ...args) => unmount` que manejan el DOM nativo directamente mediante primitivas de granularidad fina `$`
- Macro de tiempo de compilación `$i18n`: en la fase de construcción, los textos multilingües se compilan directamente como paquetes de idioma fragmentados bajo demanda, con huecos numéricos y sobrecarga de cierres reducida a lo esencial
- Cadena de distribución sin dependencias: `webc dl` y `webc pub` generan código fuente de componentes que no requiere instalación de npm, importable directamente por URL ESM en el navegador o copiable localmente para su uso
- Estático por defecto, islas dinámicas (SSG + Islands): los documentos principales, la navegación, el directorio de componentes y las fórmulas MathML se emiten como HTML semántico completo en tiempo de construcción; la búsqueda, el cambio de idioma, la copia de código y el área de prueba de componentes se mejoran gradualmente mediante islas ligeras

> [!TIP]
> Ejecute `bun dev` en la terminal para previsualizar este sitio en tiempo real en `http://127.0.0.1:3000`, con actualizaciones en caliente para `.md`, `.pug` y `.nt`.

## Puesta en marcha rápida

```sh
bun dev
bun site --ext .html --preview
```
