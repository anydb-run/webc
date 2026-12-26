# Diseño adaptable de la pantalla inicial de la página de inicio

En pantallas anchas, el título, la introducción y los botones de acción se colocan a la izquierda, y el logotipo a la derecha. En pantallas estrechas, el logotipo y el título se centran lado a lado, y la introducción y los botones ocupan cada uno una línea. Al cambiar de diseño, se conservan los nodos originales y el progreso de las animaciones.

## Ejemplo de integración

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Un nuevo paradigma de desarrollo nacido para la inteligencia artificial</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Todos los componentes</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Documentación</a>
      </div>
    </div>
  </div>
</section>
```

## Puntos clave de uso

- El componente solo proporciona estilos; no es necesario llamar a funciones de montaje. El logotipo puede ser una imagen o un contenedor con un lienzo. La interacción y la limpieza son responsabilidad del usuario.
- La introducción y el área de acciones son opcionales. En pantallas estrechas, dos botones tienen el mismo ancho; un solo botón ocupa toda el área de acciones. Los textos largos pueden pasar a la línea siguiente.
- En el nodo raíz, establezca `--hero-title` y `--hero-title-sm` para ajustar el tamaño de fuente del título en pantallas anchas y estrechas. El botón principal sigue `--bg-main`.

## Usar el logotipo de la marca

Añade `Branded` al nodo raíz y conserva el texto del título mediante `<h1><span>nombre de la marca</span></h1>`; establece `--hero-aspect` como la relación de aspecto del logotipo tipográfico. El código fuente SVG del logotipo tipográfico se importa a través de JS `?raw` y se pasa a [Word3d](../../../Word3d/i18n/zh/README.md); ya no se utiliza `--hero-word`. En pantallas estrechas, se resta el espaciado al ancho total y se divide entre la relación de aspecto del logotipo tipográfico más uno para obtener la altura común del icono y del logotipo tipográfico. Si el icono tiene un margen transparente uniforme en los cuatro bordes, se indica la proporción del margen por lado mediante `--hero-inset`. En pantallas anchas, el icono se dispone según la altura del contenido del panel izquierdo y su tamaño se limita cuando el espacio es insuficiente. En los modos de impresión y color forzado se muestra el título original.

`--hero-wide` y `--hero-narrow` controlan respectivamente el ancho máximo de la zona de texto en pantalla ancha y del bloque completo de contenido en pantalla estrecha en chino. La introducción utiliza `--hero-ink` y `--hero-edge` para controlar el color de la cara del texto y del borde inferior. La plantilla proporciona `--hero-chars` en el nodo raíz según la longitud de la traducción actual como valor inicial de la primera pantalla; al habilitar `heroView`, se monta también el componente de solo script [textFit](../../../textFit/i18n/zh/README.md), que, mediante medición con lienzo fuera de pantalla y programación dinámica, calcula automáticamente el `--hero-size` que mejor se ajusta al ancho para cada idioma. Los caracteres chinos de ancho completo tienen un mínimo de 16 píxeles, un máximo de 22 píxeles en pantalla estrecha y de 26 píxeles en pantalla ancha, y las frases cortas se alinean mediante espaciado entre caracteres.

Cuando el título debe desplazarse junto al icono, se utiliza la estructura de título de [logotipo tipográfico 3D](../../../Word3d/i18n/zh/README.md). El respaldo estático se pasa mediante JS a través de [Stage3d](../../../Stage3d/i18n/zh/README.md) y se monta bajo demanda. [Texto 3D](../../../Text3d/i18n/zh/README.md) traza las líneas en orden de lectura y aplica el relleno de color sincronizado con el logotipo tipográfico. Al desactivar los efectos dinámicos, se muestra la traducción original.
