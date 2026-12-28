# Texto tridimensional multilingüe

O contorno do texto e o do glifo sincronízanse: primeiro cúmprese o esbozo de liñas diagonais, levántanse os tacos máis baixos e a estrutura oca da capa superior, e despois inxéctase cor sólida de abaixo cara arriba. Ao pechar, o esbozo desvanécese; as liñas diagonais só aparecen no interior dos trazos do esbozo, e a cavidade do glifo mantense transparente. O navegador encárgase da tipografía, das ligaduras e do salto de liña; no texto de varias liñas, a altura de elevación limítase pola beira superior real dos glifos.

Basta colocarlle un `.Brief` que só contén texto ao carón do [emblema tridimensional](../../../Word3d/i18n/zh/README.md). Cando se emprega de forma independente, o anfitrión proporciona o dispositivo, [os parámetros do emblema](../../../wgpu/draft/letter.js) e o bucle de cadros.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Antes da inicialización, inscríbense na `pose` as tres cores do degradado da cara e a cor das paredes laterais. En cada fotograma actualízanse os parámetros e invócase `draw(progress, force)`; o progreso de escritura vaie de 0 a 1. Os cambios de tamaño, tipo de letra e tradución desperta ao anfitrión para reaxustar a maquetación.
- Un vez enviado o canvas, asúmese o nodo de texto orixinal; non se necesita superpoñer unha segunda capa de texto. Cando o anfitrión non estea visible ou se queira reducir os efectos dinámicos, invócase `hide()`; ao descargarse, invócase `dispose()`. Copias baleiras, contido de múltiples nodos e entornos nos que non se poida crear un canvas manteñen a maquetación orixinal.
- Os [trazos do chinés](../../js/han.js) só controlan a orde de aparición. Cada par de cifras hexadecimais indica secuencialmente as coordenadas horizontais e verticais; un espazo indica o levantamento do pincel. Os caracteres sen configuración désganse ao longo do glifo na orde de lectura; a escritura ligada e os símbolos combinativos manteñen a maquetación de liña completa.
