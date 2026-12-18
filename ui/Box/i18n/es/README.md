# Ventana modal emergente (compatible con máscara, botón de cierre y cierre con Esc)

Capa modal con efecto cristal esmerilado centrada, que admite contenido de tarjeta personalizado, cierre por clic en la superposición y tecla `Esc`.

## Ejemplo de uso

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Contenido del aviso')
  $add(card, title)
  return () => {}
})
```

## Descripción de los parámetros

- `render(card, boxClose)`：monta el contenido de la ventana emergente y puede devolver una función de limpieza para cerrarla
- Contenedor de destino al que se adjunta; por defecto, utiliza `$root()`
- `cls`: Clase adicional que se añade al nodo raíz `.Box` (por ejemplo, `Wide` para una ventana emergente ancha)
- `onClose`: Callback de notificación tras cerrar la ventana emergente
- `closable`: Indica si se permite el cierre mediante la superposición, el botón de cierre o la tecla `Esc`. Valor predeterminado: `true`
