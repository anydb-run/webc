# Componente de botón para copiar iconos con un solo clic (con indicación emergente y reinicio automático)

Al pasar el cursor, se muestra «Copiar». Tras la escritura en el portapapeles, se muestra «Copiado»; si el navegador deniega la escritura, se muestra «Error al copiar». El aviso se restablece automáticamente a los dos segundos.

## Puntos clave de integración

Pasa la función que obtiene el texto a `Copy(dom, textGet)`. Por ejemplo, para copiar el contenido de un campo de entrada, usa `Copy(dom, () => input.value)`; el valor se lee solo al hacer clic. No es necesario volver a montar cuando el texto cambia. Al salir de la página, llama a la función de desmontaje que devuelve.

## Ejemplo de uso

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Descripción de parámetros

- `dom`: nodo de destino al que se adjunta el componente
- `textGet()`：función que lee el texto a copiar cada vez que se hace clic; debe devolver una cadena de texto
- Valor de retorno: función de limpieza `unmount()` que elimina eventos, temporizadores y la suscripción al idioma
