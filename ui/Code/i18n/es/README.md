# Contenedor de visualización de código en tono claro con copia en un clic

Bloques de código y cuadros de comandos de una línea con efecto de cristal, sutil degradado y tonos claros, con botón de copiar integrado mediante icono `Copy`.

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
