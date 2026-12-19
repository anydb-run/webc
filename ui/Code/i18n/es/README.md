# Contenedor de visualización de código en tono claro con copia en un clic

Bloques de código y cuadros de comandos de una línea con efecto de cristal, sutil degradado y tonos claros, con botón de copiar integrado mediante icono `Copy`.

## Puntos clave de integración

Cuando solo se muestre un fragmento de texto, use `Code(dom, text)`. El identificador de idioma y los modos en línea son opcionales. Cuando el comando cambie, llame directamente a `setText(next)`; el botón de copiar leerá el contenido actualizado. Al eliminar el bloque de código, llame a `unmount()` para limpiar también la interacción de copiado.

## Ejemplos de uso

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parámetros y valores de retorno

- `dom`: nodo anfitrión de montaje
- `text`: Cadena de código inicial, que se actualiza in situ mediante `setText(text)` posteriormente
- `lang`: identificador de idioma opcional
- `inline`: si se habilita el modo compacto de comandos de una línea; por defecto, `false`
- Devuelve `[setText, unmount]`: función de actualización del contenido y función de limpieza al desmontar
- Si ya existe un nodo de código, utilice la exportación con nombre `codeCopy(root, code)` para añadir un botón de copiar al contenedor. La función de limpieza devuelta permite eliminar el botón manteniendo el código original.
