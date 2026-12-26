# Botón de cambio de idioma y ventana emergente de selección con desplazamiento virtual

Integrar la lista de idiomas de `@i18n.site/lang` y combinarla con `Box` y `Scroll` para ofrecer una experiencia de cambio de idioma sin recargar la página.

Al hacer clic en el botón, primero se muestra la ventana `Load` y a continuación se cargan la lista de idiomas y el componente de desplazamiento. Se puede cerrar durante la espera; si la carga falla, es posible reintentar dentro de la ventana.

## Puntos clave de la integración

En la entrada personalizada de la aplicación, importe y llame primero a `init(lang_li, from_lang, initial)` desde `ui/$i18n/_.js`. `I18n(dom)` usa por defecto la lista de idiomas en tiempo de ejecución. Especificar `code_li` permite limitar el alcance. Al seleccionar un idioma, el componente primero llama a `setLang(code)` y luego ejecuta el `onPick(code)` opcional, que es el lugar adecuado para actualizar la dirección.

## Ejemplo de uso

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Descripción de la interfaz

- Exporta por defecto `I18n(dom, code_li, pop_dom, onPick)`: monta el botón del icono de idioma y devuelve `unmount()`
- La exportación con nombre `i18nOpen(pop_dom, code_li, onPick, onClose)` abre directamente la ventana de selección de idiomas y devuelve la función de cierre. Por ejemplo: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
