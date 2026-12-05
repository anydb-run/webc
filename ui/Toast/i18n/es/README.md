# Aviso de mensaje ligero apilado (compatible con estado normal y de error)

En la esquina superior derecha de la pantalla, muestra una barra flotante de mensajes apilada que se puede cerrar manualmente o desaparecer automáticamente, compatible con Web y Lynx.

## Ejemplo de uso

```js
import { toast, toastErr } from './Toast/_.js'

toast('Modificaciones guardadas', 3)
toastErr('Fallo en la solicitud de red')
```

## Parámetros y exportación

- Muestra una barra de notificación y devuelve la función `close()` para cerrarla; cuando `timeout_s = 0`, no se cierra automáticamente
- Muestra una barra de notificación con estilo de error en rojo
- La exportación por defecto es idéntica a `toast`
