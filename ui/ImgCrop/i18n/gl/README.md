# Seleccionar a área de recorte na imaxe orixinal

Prema na miniatura superior para probar cinco proporcións diferentes da imaxe orixinal. Ao cambiar de exemplo, o recadro volve situarse no centro da imaxe. O icono de carga inferior permite seleccionar imaxes locais.

A imaxe orixinal ocupa por completo o ancho da área de recorte segundo as súas proporcións. Se a altura da imaxe supera o 40 % da altura da pantalla, pode desplazarse para vela; nos móbiles, tamén se pode deslizar cara arriba ou cara abaixo desde fóra do recadro. Os botóns de vista previa e carga permanecen sempre debaixo da área de recorte.

Arrastre o recadro para axustar a súa posición ou arrastre calquera esquina para cambiar o tamaño; tamén pode usar dous dedos. Se preme fóra do recadro, este desprázase ata ese punto. Na parte inferior móstrase en tempo real unha vista previa do avatar circular; ao exportar, consérvanse as catro esquinas cadradas.

## Tamaño mínimo de recorte

O cuarto parámetro de `ImgCrop(dom, url, onReady?, min_size?)` indica a lonxitude mínima dun lado do recadro sobre a imaxe orixinal, en píxeles; debe ser un enteiro positivo. Por defecto, calcúlase a partir dun avatar de 128 px visualizado nunha pantalla de 2×, polo que a lonxitude mínima é de 256 píxeles. Aplícase o mesmo estándar en todos os dispositivos e o valor proporcionado actúa directamente.

Por exemplo, `ImgCrop(dom, url, undefined, 320)` esixe que o recadro teña polo menos 320 × 320 píxeles. Se algún dos lados da imaxe orixinal é inferior a 320 píxeles, a interface indicará que se debe seleccionar outra imaxe. Se se quere garantir que a imaxe exportada de 512 × 512 non amplíe a imaxe orixinal, propórtase `512`.

## Gardar a imaxe

O botón de gardar sitúase no formulario exterior. Cando o usuario o preme, a parte que chama á función obtén o resultado do recorte mediante `file()`.

Despois de centrar o foco na imaxe orixinal, utilice as teclas de dirección para mover o recadro; manteña premida Shift para facer axustes de un píxel á vez. Utilice a tecla de máis para ampliar o recadro e a de menos para diminuílo.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` pode ser tanto a dirección do avatar actual como a dirección temporal dun ficheiro local. As imaxes procedentes doutros dominios requiren que o servizo de imaxes permita que a páxina actual as lea mediante CORS. Se preme no icono de carga situado á dereita da vista previa, poderá seleccionar de novo unha imaxe en formato JPG, PNG ou WebP.
- `onReady(ready)` é opcional. Cando comece a carga ou se cambie de imaxe, pásaselle `false`. Mentres se descodifica a imaxe, móstrase [Load](https://webc.site/zh/ui/Load); só se pásase `true` cando as dimensións son correctas e a vista previa se renderizou por completo.
- `stage` mostra a imaxe orixinal e o recadro e recibe o foco do teclado. `canvas` mostra a vista previa do recorte.
- `file()` devolve de forma asíncrona un ficheiro PNG de 512 × 512. Se a imaxe aínda non está lista, devolve `null`. O compoñente só se encarga do recorte; a carga corre a cargo da parte que chama á función.
- `unmount()` elimina o compoñente e libera as direccións temporais xeradas internamente ao cambiar de imaxe. A dirección temporal proporcionada debe ser liberada pola parte que chama á función despois da eliminación.
