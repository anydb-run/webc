# Campo de entrada con etiqueta flotante y efecto de vidrio líquido

Campo de entrada con etiqueta flotante implementado exclusivamente con CSS. Cuando no hay texto, la etiqueta se centra y actúa como marcador de posición; al enfocarse o al haber contenido, se reduce y se desplaza suavemente hacia arriba para convertirse en una etiqueta superior. Además, exporta una función de montaje ligera que permite actualizar in situ la etiqueta y el mensaje al cambiar de idioma, sin perder el contenido introducido ni el foco.

## Ejemplo de uso

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

En una página HTML estática también se puede escribir directamente la siguiente estructura para reutilizar los estilos CSS puros:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Interfaz y parámetros

- `Input(dom, val = '', type = 'text', cls = '')`: monta un `<label class="Input">` en `dom` y devuelve `[ipt, set, unmount]`
- `ipt`: elemento `<input>` nativo; se puede leer o escribir directamente en `.value` o establecer `.disabled = true`
- `set(label, hint?)`: actualiza in situ el texto de la etiqueta flotante; si se pasa `hint`, también actualiza el mensaje secundario de enfoque (si no se pasa o es un valor vacío, se mantiene automáticamente `' '` para activar el cambio de estado en CSS)
- `unmount()`: desmonta el nodo y limpia los recursos

## Clases de estilo y descripción de estados

- `.Input`: campo de entrada flotante con efecto de vidrio líquido y una altura predeterminada de `52px`; admite posicionamiento lógico RTL y un resplandor de foco al pasar el cursor
- `.Input.Sm`: versión compacta con una altura de `42px` y bordes redondeados de `10px`, adecuada para barras de herramientas y filas combinadas de formularios
- `.Input.Mono`: cambia el contenido introducido a la fuente monoespaciada `--font-mono`, mientras que la etiqueta conserva la fuente sans serif habitual
- `.Input.Err`: estado de validación de error; el borde, el resplandor de foco, el cursor y la etiqueta flotante cambian uniformemente a un rojo de advertencia
- `input:disabled`: presenta automáticamente un fondo gris semitransparente y un cursor deshabilitado cuando el campo está desactivado
