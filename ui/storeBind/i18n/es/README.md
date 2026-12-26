# Vinculación bidireccional entre el almacenamiento local y el estado de la página

En el navegador, vincula cadenas de texto por nombre de clave. Reutiliza [store](https://webc.site/zh/ui/store) para leer y escribir en localStorage, [rx](https://webc.site/zh/ui/rx) para sincronizar instancias dentro de la misma página y [dom](https://webc.site/zh/ui/dom) para compartir la escucha de storage entre pestañas.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` recibe un nombre de clave no vacío y una función de actualización. Al realizar la vinculación por primera vez, se llama inmediatamente a `apply(value)`. Si no existe ningún registro o el almacenamiento no está disponible, se pasa una cadena vacía.
- `save(value)` escribe la cadena de texto y notifica a las demás vinculaciones con el mismo nombre, sin realizar una escritura de vuelta al emisor. Si el valor es idéntico, no se envía ninguna notificación. Cuando se modifica o se elimina un registro desde otra pestaña, se vuelve a leer esa clave.
- Utiliza nombres de clave diferentes para campos distintos. Aunque el almacenamiento no esté disponible, las instancias ya montadas en la página actual pueden seguir sincronizándose.
- `unbind()` desvincula la conexión y desactiva la función de escritura devuelta en esta llamada. Se puede invocar varias veces.
