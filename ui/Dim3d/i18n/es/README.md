# Capa de superposición de anotaciones de cotas para dibujo técnico

Capa de superposición vectorial que muestra anotaciones numéricas en tiempo real junto al plano de dibujo de WebGPU. Se mantiene nítida en pantallas de alta densidad, sin memoria de texturas ni sobrecoste de shaders adicionales, y desmonta automáticamente los nodos cuando se retrae la regla.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)`: `host` es el contenedor que aloja la superposición; `spec_li` es un arreglo de tuplas de anotación `[x, y, value_units, align, prefix]`, donde `align` toma `0` (alineación izquierda), `1` (centrado) o `2` (alineación derecha), y `prefix` es opcional (p. ej., el símbolo de diámetro `Ø `).
- Opciones `opt`: `span` (longitud del lado del marco de vista, por defecto `128`), `font_size` (tamaño de fuente en unidades de usuario SVG, por defecto `3.25`), `ink` (arreglo RGB normalizado), `flip_y` (si se invierte el eje Y para coincidir con WebGPU, donde hacia arriba es positivo, por defecto `true`), `count` (si se cuenta de forma progresiva según el avance, por defecto `true`), `slide` (desplazamiento de deslizamiento de entrada, por defecto `1.6`), `decimals` (número de decimales, por defecto `2`).
- `update(prog_li, unit?, alpha?)`: actualiza los números y las posiciones según el avance `0..1` de cada elemento y el factor de escala en tiempo real; cuando el avance se aproxima a `1`, se ajusta automáticamente al valor final exacto, omite las escrituras al DOM si no hay cambios y devuelve si se produjo una actualización en este fotograma.
- Condiciones límite: no se muestra el sufijo de unidad y se usan cifras de ancho fijo para evitar el temblor del conteo; cuando la opacidad de todas las anotaciones no supera `0.002`, se elimina automáticamente el nodo `<svg>`; `unmount()` puede invocarse de forma idempotente.
