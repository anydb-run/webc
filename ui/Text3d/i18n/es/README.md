# Texto tridimensional multilingüe

El texto renderizado y el glifo se trazan simultáneamente: primero se aplica un tramado diagonal sobre el calco base, se elevan los espaciadores más bajos y el armazón superior hueco de mayor altura, y a continuación se inyecta el color sólido de abajo hacia arriba. Al cerrarse, el calco se desvanece; el tramado diagonal solo aparece en el interior de los trazos del calco y los contrapuntos se mantienen transparentes. El navegador se encarga de la tipografía, las ligaduras y el ajuste de líneas; en textos de varias líneas, la altura máxima de elevación se limita en función del ascenso real del glifo.

Coloque junto al [logotipo 3D](../../../Word3d/i18n/zh/README.md) un `.Brief` que solo contenga texto y ya está. En uso autónomo, el host proporciona el dispositivo, los [parámetros del logotipo](../../../wgpu/draft/letter.js) y el bucle de fotogramas.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Antes de la inicialización, escribir en `pose` los tres colores del degradado de la superficie y el color de la pared lateral. En cada fotograma, actualizar los parámetros y llamar a `draw(progress, force)`; el progreso de escritura va de 0 a 1. Los cambios en tamaño, tipografía y traducción despiertan al anfitrión para que reorganice la composición.
- Tras la presentación del lienzo, asume el control del nodo de texto original; no es necesario superponer una segunda capa de texto. Llamar a `hide()` cuando el anfitrión no sea visible o se desee reducir los efectos dinámicos; llamar a `dispose()` al desmontar. Copia vacía, contenido multinodo y entornos donde no se pueda crear un lienzo conservan la composición original.
- [Trazos de los caracteres chinos](../../js/han.js) solo controla el orden de aparición. Cada par de dígitos hexadecimales representa sucesivamente las coordenadas horizontal y vertical; el espacio indica que se levanta el pincel. Los caracteres no configurados se despliegan a lo largo del glifo en orden de lectura; las ligaduras y los símbolos de combinación mantienen la composición de la línea completa.
