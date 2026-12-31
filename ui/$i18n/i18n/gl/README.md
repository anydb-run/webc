# Cargar o vocabulario segundo sexa necesario e actualizar o compoñente no mesmo lugar ao cambiar de idioma

O compoñente subscríbese ao texto mediante `$i18n`. Varios compoñentes comparten o idioma actual e as pestañas da mesma orixe sincronízanse mediante `BroadcastChannel`. Cando se necesite un botón para seleccionar o idioma, utilízase xunto con [I18n](../../../I18n/i18n/zh/README.md).

## Cambiar de idioma

Os sitios WebC e as vistas previas independentes inicialízanse automaticamente. Ao montar unha aplicación por conta propia, establécese a lista de idiomas e o idioma de orixe antes de montar o compoñente. Se se omite o terceiro parámetro, `init` detecta automaticamente o idioma inicial.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Cando a aplicación pecha, chámase primeiro a `un()` para cancelar a propia subscrición e despois a `unLang()` para pechar o canle entre pestañas, limpar a caché e deter a vinculación do vocabulario. Tras inicializar de novo, a función de limpeza antiga non pecha a nova instancia.
- `init(lang_li, source, initial?)`: establece a lista de idiomas dispoñibles e o idioma de orixe; se se omite `initial`, detéctase automaticamente, e devolve unha función de limpeza. Chamala sen parámetros detén a escoita, pecha o canle e baleira a caché.
- `LANG` e `LANG_LI` son, respectivamente, o idioma actual e a lista de idiomas dispoñibles.
- `langDetect(lang_li, source, candidate?)` coincide sucesivamente co idioma especificado, o almacenamento local e as preferencias do navegador e, finalmente, retrocede ao idioma de orixe ou ao primeiro elemento da lista.
- `onLang(fn)` chámase inmediatamente unha vez cando xa existe un idioma. Ao desmontar, chámase a `un()` devolta.
- `setLang(code)` actualiza o idioma actual e notifica os subscritores. Establecer de novo o mesmo idioma non refresca.

## Texto dos compoñentes

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` precisa ser procesado polo compilador WebC. Os parámetros da devolución de chamada corresponden ás chaves de `_.nt` do idioma de orixe do compoñente. Ao desmontar, chámase a `un()`. En tempo de execución ignóranse as solicitudes antigas que se devolvan antes de cambiar de idioma ou despois de desmontar. Se a solicitude actual falla, consérvase o texto xa mostrado, envíase o erro á consola e bórrase a caché fallida. Ao cargar de novo ese idioma, pódese volver solicitar. Os compoñentes instalados directamente ou importados desde un CDN xa están compilados.

## Métodos de carga

- Para todo o sitio utilízase `setPacks(prefix, hash_li)`, coa orde de `hash_li` igual ca a lista de idiomas. `setProdLoad(load)` rexistra un cargador personalizado; `load(code)` devolve unha Promise que se resolve nunha matriz bidimensional ordenada por número de compoñente, coas entradas de cada compoñente ordenadas segundo a orde de compilación. Volver rexistralo baleira a caché dos paquetes de idiomas de todo o sitio.
- `langWait(code)` precarga os paquetes de idiomas de todo o sitio. Le a caché segundo o resultado da coincidencia de idioma e lanza un erro se a carga falla. No modo de desenvolvemento impórtase desde `$i18n/dev.js` `devWait(comp_key, code)` para precargar o vocabulario dun único compoñente.
- `i18nReg(comp_id, apply)` subscríbese ao vocabulario de todo o sitio, `i18nComp(meta_url, source, lang_li, base_rel, apply)` subscríbese ao vocabulario dun compoñente independente e `i18nDemo(source, lang_li, prefix, hash_li, apply)` subscríbese ao vocabulario dunha demostración en liña. As tres devolven unha función de limpeza, e `apply` recibe a matriz ou o obxecto de entradas correspondente ao compoñente.
- `@webc.site/ui/$i18n/dev.js` tamén exporta `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` e `devWatch(path, refresh = i18nDevDrop)`. `devWatch` devolve unha función de detención que pecha automaticamente o fluxo de eventos cando a páxina se oculta. O código fonte dos compoñentes usa uniformemente `$i18n`; o compilador de desenvolvemento escolle automaticamente o punto de entrada de desenvolvemento, mentres que as versións descargadas e as de CDN non inclúen lóxica de actualización en quente.
