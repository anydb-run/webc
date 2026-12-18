# Componente de botón para copiar iconos con un solo clic (con indicación emergente y reinicio automático)

Control compacto de copia de iconos: al pasar el cursor o hacer clic, muestra el estado mediante una burbuja flotante y se reinicia automáticamente a los dos segundos.

## Ejemplo de uso

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Descripción de parámetros

- `dom`: nodo de destino al que se adjunta el componente
- `textGet()`：función que lee el texto a copiar cada vez que se hace clic; debe devolver una cadena de texto
- Valor de retorno: función de limpieza `unmount()` que elimina eventos, temporizadores y la suscripción al idioma
