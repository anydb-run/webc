# Seleccionar el área de recorte en la imagen original

Haz clic en la miniatura superior para probar el recorte con la imagen original en cinco proporciones diferentes. Al cambiar de ejemplo, el recuadro vuelve al centro de la imagen. El icono de carga inferior permite seleccionar una imagen local.

La imagen original se escala proporcionalmente para ocupar todo el ancho del área de recorte. Si la altura de la imagen supera el 40 % de la altura de la ventana, se puede desplazarse para verla; en dispositivos móviles, se desliza hacia arriba o hacia abajo desde fuera del recuadro. Los botones de vista previa y de carga permanecen siempre debajo del área de recorte.

Arrastra el recuadro para ajustar su posición, o arrastra una de sus esquinas y usa dos dedos para cambiar el tamaño. Haz clic fuera del recuadro para moverlo a esa ubicación. Debajo se muestra en tiempo real una vista previa del avatar circular; al exportar se conservan las cuatro esquinas del cuadrado.

## Tamaño mínimo de recorte

El cuarto parámetro de `ImgCrop(dom, url, onReady?, min_size?)` indica el lado mínimo del recuadro sobre la imagen original, en píxeles; debe ser un entero positivo. Por defecto se calcula a partir de un avatar de 128 px mostrado en pantalla de 2x, con un lado mínimo de 256 píxeles. Todos los dispositivos aplican el mismo estándar y el valor introducido se aplica directamente.

Por ejemplo, `ImgCrop(dom, url, undefined, 320)` exige que el recuadro mida al menos 320 × 320 píxeles. Si algún lado de la imagen original es inferior a 320 píxeles, la interfaz pedirá que se elija otra imagen. Para garantizar que la imagen exportada de 512 × 512 no amplíe la original, introduzca `512`.

## Guardar la imagen

El botón de guardado se coloca en el formulario exterior. Cuando el usuario hace clic en Guardar, el código que llama obtiene el resultado del recorte mediante `file()`.

Tras enfocar la imagen original, use las teclas de dirección para mover el recuadro; mantenga pulsada Shift para ajustar un píxel a la vez. Use la tecla de más para ampliar el recuadro y la de menos para reducirlo.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` puede ser la dirección del avatar actual o una dirección temporal de un archivo local. Las imágenes de otros dominios requieren que el servicio de imágenes permita a la página actual acceder a ellas mediante CORS. Al hacer clic en el icono de carga situado a la derecha de la vista previa, puede volver a seleccionar una imagen en formato JPG, PNG o WebP.
- `onReady(ready)` es opcional. Se pasa `false` al iniciar la carga o al cambiar de imagen. Durante la decodificación de la imagen se muestra [Load](https://webc.site/zh/ui/Load); solo se pasa `true` cuando las dimensiones son correctas y la vista previa se ha renderizado.
- `stage` muestra la imagen original y el recuadro, y recibe el foco del teclado. `canvas` muestra la vista previa del recorte.
- `file()` devuelve de forma asíncrona un archivo PNG de 512 × 512. Si la imagen aún no está lista, devuelve `null`. El componente solo se encarga del recorte; la carga la gestiona el código que llama.
- `unmount()` elimina el componente y libera las direcciones temporales generadas internamente al cambiar de imagen. Las direcciones temporales proporcionadas deben ser liberadas por el código que llama después de la desinstalación.
