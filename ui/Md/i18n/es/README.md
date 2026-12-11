# Componente ligero y seguro para renderizar Markdown

Renderiza texto Markdown en nodos de diseño integrados en el lienzo, filtra protocolos de enlace peligrosos e incrusta bloques de código `Code` con botones de copiado.

## Ejemplo de uso

```js
const [setMd, unmount] = Md(host, '# Título\n\nContenido principal')
```

## Parámetros y exportaciones

- Exportación por defecto `Md(dom, md_text)`: monta el contenedor del documento y devuelve `[setMd, unmount]`
- Exportación nombrada `mdSplit(md_text)`: extrae la primera línea `# ` como resumen y devuelve `[brief, body]`
- Exportación nombrada `mdRender(host, md_text)`: renderiza directamente el contenido en el nodo especificado y devuelve una función de limpieza
- Exportar la función `mdHydrate(root)`: envuelve automáticamente en un contenedor los bloques de código `pre.MdCode` para renderizado estático y les adjunta un botón de copiar `Copy`; devuelve la función de desmontaje.
