# Palabra en relieve sincronizada con el icono

Comparten con el icono principal el dispositivo WebGPU, la entrada de puntero y el bucle de fotogramas. El wordmark y la descripción se trazan de forma sincronizada, trazo a trazo: primero se cubre la base en 2D con líneas diagonales; la base permanece en su sitio, mientras que la arandela intermedia y el marco volumétrico superior se elevan como un armazón hueco, y a continuación se inyecta líquido de forma escalonada y gradual. Cuando los volúmenes regresan a su posición original, la base se desvanece. Al pasar el cursor o tocar cualquiera de las dos líneas, ambas ondulan juntas en la misma posición y el icono se inclina en consecuencia.

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

En el contenedor padre solo se establece `--hero-aspect` (relación de aspecto del encuadre). El código fuente SVG del wordmark se importa en JS mediante `?raw`; la paleta de colores y el grosor de línea se pasan a través del parámetro `theme`, y ya no se utiliza `--hero-word`. La maquetación del título y la descripción, véase [Hero](../../../Hero/i18n/zh/README.md).

- Requisitos de los glifos SVG: todas las letras se fusionan de izquierda a derecha en una única trayectoria, las contraformas siguen de cerca el contorno exterior, se emplean únicamente coordenadas absolutas `M/L/H/V/Q/Z` con cierre, y los rangos horizontales no se solapan. Usar un degradado vertical de tres paradas al 0%, 55% y 100%; el primer `<use>` usa `y` para especificar el grosor de extrusión y el color de las paredes laterales, el segundo dibuja la cara del glifo; todos los colores en hexadecimal de seis dígitos.
- Función de sincronización `track(out, pose)`: escribe los desplazamientos definidos por los [parámetros del logotipo](../../../wgpu/draft/letter.js) y devuelve el progreso de la [presentación 3D](../../../Text3d/i18n/zh/README.md) (de 0 a 1).
- El [progreso de conformación](../../js/form.js) llama por defecto a `form(out, t)`, donde `t` es el progreso total de 0 a 1. Cuando sea necesario seguir el montaje o desmontaje del icono, se invocan las [funciones de ensamblaje](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` y `assembly(out, time, paper, face, written = 1)`. `assembly` devuelve `FORM`; basta con pasarla directamente a la presentación para sincronizar la escritura; `written` especifica el momento en que termina de escribirse.
- `HATCH` controla el progreso de las líneas diagonales del borrador; `GAP` y `SPACER` controlan la separación entre los separadores de la capa intermedia y la inyección de líquido; `FRAME` controla el grosor de la estructura hueca de la capa superior (sin líneas diagonales); `FILL` controla la superficie principal del líquido; `LAYER` controla la distancia entre el carácter y el borrador. `CLEARANCE` en los [parámetros de proyección](../../js/projection.js) solo aumenta la altura de flotación del título principal; la unidad es la altura del carácter.
- `SWEEP` controla la propagación de los pliegues. `PULL`, `DUST` y `CLOCK` controlan las fuerzas y las partículas en el lado cercano al icono; en reposo, todos pasan a cero.
- El wordmark y la descripción volumétrica admiten inicialización en paralelo; una vez que los parámetros se estabilizan, se detiene el envío. Al desactivar los efectos dinámicos, salir del viewport o perder el dispositivo, se restauran los glifos ocultos y la descripción completa.
