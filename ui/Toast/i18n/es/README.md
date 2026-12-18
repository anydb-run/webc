# Aviso de mensaje ligero apilado (compatible con estado normal y de error)

En la esquina superior derecha de la pantalla, muestra una barra flotante de mensajes apilada que se puede cerrar manualmente o desaparecer automáticamente.

## Ejemplo de uso

```js
toast('Modificaciones guardadas', 3)
toastRender((body, close) => {
  body.textContent = 'Contenido personalizado'
  close()
})
toastErr('Fallo en la solicitud de red')
```

## Parámetros y exportación

- `toast(msg, timeout_s = 5, dom = null)`：Muestra una barra de notificación de texto plano y devuelve la función `close()` para cerrarla; cuando `timeout_s = 0`, no se cierra automáticamente.
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` permite personalizar el contenido y devuelve una función de limpieza.
- `toastErr(msg, timeout_s = 5, dom = null)`：Utiliza la misma implementación subyacente y muestra una barra de notificación de texto con estilo de error en rojo.
- La exportación por defecto es idéntica a `toast`
