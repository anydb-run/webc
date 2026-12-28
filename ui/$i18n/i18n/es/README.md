# Cargar el diccionario bajo demanda y actualizar el componente in situ al cambiar de idioma

Los componentes se suscriben a los textos mediante `$i18n`. Varios componentes comparten el idioma actual, y las pestañas del mismo origen se sincronizan a través de `BroadcastChannel`. Si se necesita un botón para seleccionar el idioma, utilícelo junto con [I18n](../../../I18n/i18n/zh/README.md).

## Cambiar de idioma

Los sitios WebC y las vistas previas independientes se inicializan automáticamente. Si ensambla la aplicación por su cuenta, establezca la lista de idiomas y el idioma de origen antes de montar el componente. Si se omite el tercer parámetro, `init` detecta automáticamente el idioma inicial.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Al cerrar la aplicación, llame primero a `un()` para cancelar la propia suscripción y luego a `unLang()` para cerrar el canal entre pestañas, limpiar la caché y detener la vinculación del diccionario. Tras una inicialización repetida, la función de limpieza anterior no cerrará la nueva instancia.
- `init(lang_li, source, initial?)`: establece la lista de idiomas disponibles y el idioma de origen; si se omite `initial`, se detecta automáticamente. Devuelve una función de limpieza. Una llamada sin argumentos detiene la escucha, cierra el canal y vacía la caché.
- `LANG` y `LANG_LI` son, respectivamente, el idioma actual y la lista de idiomas disponibles.
- `langDetect(lang_li, source, candidate?)` intenta coincidir sucesivamente con el idioma especificado, el almacenamiento local y las preferencias del navegador, y finalmente recurre al idioma de origen o al primer elemento de la lista.
- `onLang(fn)` llama a la función de inmediato si ya existe un idioma. Al desmontar, llame a la función `un()` devuelta.
- `setLang(code)` actualiza el idioma actual e informa a los suscriptores. Establecer repetidamente el mismo idioma no provoca una actualización.

## Textos del componente

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` debe ser procesado por el compilador de WebC. El parámetro de la función de callback corresponde a la clave de `_.nt` del idioma de origen del componente. Al desmontar, llame a `un()`. En tiempo de ejecución, se ignoran las solicitudes antiguas que se devuelvan antes del cambio de idioma o después del desmontaje. Si la solicitud actual falla, se conserva el texto ya mostrado, se envía el error a la consola y se elimina la caché fallida. La próxima vez que se cargue ese idioma, se podrá volver a realizar la solicitud. Los componentes instalados directamente o importados desde un CDN ya han sido compilados.

## Formas de carga

- Para todo el sitio, use `setPacks(prefix, hash_li)`, donde el orden de `hash_li` coincide con la lista de idiomas. `setProdLoad(load)` registra un cargador personalizado; `load(code)` devuelve una Promise que se resuelve en un arreglo bidimensional ordenado por número de componente, con las entradas de cada componente dispuestas según el orden de compilación. Volver a registrar vacía la caché de paquetes de idioma de todo el sitio.
- `langWait(code)` precarga el paquete de idioma de todo el sitio. Lee la caché según el resultado de la coincidencia de idioma y lanza un error si la carga falla. En modo de desarrollo, importe `devWait(comp_key, code)` desde `$i18n/dev.js` para precargar el diccionario de un único componente.
- `i18nReg(comp_id, apply)` se suscribe al diccionario de todo el sitio; `i18nComp(meta_url, source, lang_li, base_rel, apply)` se suscribe al diccionario de un componente independiente; `i18nDemo(source, lang_li, prefix, hash_li, apply)` se suscribe al diccionario de una demostración en línea. Las tres devuelven una función de limpieza, y `apply` recibe el arreglo u objeto de entradas correspondiente al componente.
- `@webc.site/ui/$i18n/dev.js` también exporta `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` y `devWatch(path, refresh = i18nDevDrop)`. `devWatch` devuelve una función de detención que cierra automáticamente el flujo de eventos cuando la página se oculta. El código fuente de los componentes utiliza de forma uniforme `$i18n`; el compilador de desarrollo selecciona automáticamente la entrada de desarrollo, mientras que las versiones descargadas y las de CDN no incluyen la lógica de actualización en caliente.
