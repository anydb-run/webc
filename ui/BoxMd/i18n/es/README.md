# Leer Markdown en un diálogo emergente

Ejecute `webc add BoxMd` para mostrar acuerdos de usuario, documentación de ayuda y páginas de instrucciones. Al llamarlo, pase la dirección del archivo Markdown.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` reutiliza [Box](https://webc.site/zh/ui/Box) y [Md](https://webc.site/zh/ui/Md). Se monta de forma predeterminada en el nodo raíz de la página y, al cerrarse, restaura el foco anterior. `await BoxMd(url)` devuelve `false`. El diálogo solo sirve para lectura; cerrarlo no envía un registro de aceptación.

- El componente solicita la dirección del documento mediante `GET`; si el servidor responde con éxito, devuelve directamente el texto Markdown. El componente lee el cuerpo con `Response.text()`; ante una anomalía de red o una respuesta no 2xx, se muestra un botón de reintentar.
- La variable `$LANG` en la dirección se sustituye por el idioma actual, por ejemplo `/legal/zh/terms.md`. Al cambiar de idioma dentro del diálogo, se vuelve a cargar y se interrumpe la solicitud anterior.
- El título de primer nivel de la primera línea del documento se muestra sobre el cuerpo. Los enlaces e imágenes relativos se resuelven a partir del directorio del documento.
- El diálogo ocupa como máximo el 76 % de la altura del visor y el área de desplazamiento del cuerpo, como máximo, el 68 %. Los documentos cortos se ajustan al contenido; los largos se desplazan mediante la barra de desplazamiento virtual de [Scroll](https://webc.site/zh/ui/Scroll), con soporte para arrastre, rueda y táctil.
- Al abrir el diálogo se muestra inmediatamente [Load](https://webc.site/zh/ui/Load), mientras se solicita el documento y se cargan los componentes de renderizado y desplazamiento según sea necesario. Si la carga falla, se puede reintentar. Pulsar `Esc` cierra solo el diálogo superior. Para un cierre manual, use la exportación nombrada `mdDialog(url, dom?)`, que devuelve `[result, close]`. Llame a `close()` para cerrar el diálogo y `await result` para esperar su finalización.
